# Fetches mandi prices for all states from data.gov.in and writes mandi\<state>.js and mandi\index.js for the app.
# Takes today's feed plus the last $Days days, and keeps the newest price of every item in every market.
# A few older days are read only for market names, so markets that sent nothing lately are still listed.
# Reads the key from api-key.txt; the key is never printed or written to the app's files.
param([int]$Days = 14, [int[]]$NameDays = @(30, 60, 100, 150, 200, 260))
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
[Net.ServicePointManager]::DefaultConnectionLimit = 6
Add-Type -AssemblyName System.Net.Http, System.Web.Extensions

$key = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'api-key.txt')).Trim()
if (-not $key -or $key -like 'YAHAN*') { Write-Output 'Pehle api-key.txt mein apni key paste karke save karein.'; exit 1 }

Add-Type -ReferencedAssemblies System.Net.Http, System.Web.Extensions -TypeDefinition @'
using System; using System.Collections.Generic; using System.Globalization; using System.Linq; using System.Net.Http; using System.Text; using System.Text.RegularExpressions;
using System.Threading; using System.Threading.Tasks; using System.Web.Script.Serialization;
public class MandiRow { public string C, V, Grade; public double Lo, Hi, Mid; public DateTime D; }
public class MandiMarket { public string District, Name; public Dictionary<string, MandiRow> Rows = new Dictionary<string, MandiRow>(); }
public class MandiJob {
  static readonly Dictionary<string, string> Fix = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
    {"Chattisgarh","Chhattisgarh"},{"Keralam","Kerala"},{"NCT of Delhi","Delhi"},{"Uttrakhand","Uttarakhand"},{"Pondicherry","Puducherry"},
    {"Orissa","Odisha"},{"Andaman and Nicobar","Andaman and Nicobar Islands"},{"Jammu & Kashmir","Jammu and Kashmir"} };
  public SortedDictionary<string, Dictionary<string, MandiMarket>> States = new SortedDictionary<string, Dictionary<string, MandiMarket>>(StringComparer.Ordinal);
  public List<string> Failed = new List<string>(); public int Skipped, Read;
  public SortedDictionary<DateTime, int> PerDay = new SortedDictionary<DateTime, int>();
  static string S(Dictionary<string, object> r, string k) { object v; if (!r.TryGetValue(k, out v) && !r.TryGetValue(k.ToLowerInvariant(), out v)) return ""; return Regex.Replace(Convert.ToString(v, CultureInfo.InvariantCulture) ?? "", @"\s+", " ").Trim(); }
  static double N(string s) { double d; return double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, out d) ? d : 0; }
  // Old and new spellings of the same district, as the data itself uses them
  static readonly Dictionary<string, string> Renamed = (@"karnataka/Mysore=Mysuru;karnataka/Bijapur=Vijayapura;karnataka/Kalburgi=Kalaburagi;karnataka/Shimoga=Shivamogga;karnataka/Belgaum=Belagavi;karnataka/Bangalore=Bengaluru;
karnataka/Chamrajnagar=Chamarajanagar;karnataka/Chikmagalur=Chikkamagaluru;karnataka/Mangalore(Dakshin Kannad)=Dakshina Kannada;karnataka/Karwar(Uttar Kannad)=Uttara Kannada;karnataka/Tumkur=Tumakuru;karnataka/Madikeri(Kodagu)=Kodagu;
karnataka/Yadgiri=Yadgir;maharashtra/Sholapur=Solapur;maharashtra/Vashim=Washim;maharashtra/Dharashiv(Usmanabad)=Dharashiv;maharashtra/Jalana=Jalna;maharashtra/Ahmednagar=Ahilyanagar;madhya-pradesh/Hoshangabad=Narmadapuram;
andhra-pradesh/Cuddapah=YSR Kadapa;andhra-pradesh/Nellore=SPSR Nellore;andhra-pradesh/Anantapur=Ananthapuramu;telangana/Hanmakonda=Hanumakonda;telangana/Jagityal=Jagtial;telangana/Bhupalapally=Jayashankar Bhupalapally;
tamil-nadu/Tuticorin=Thoothukudi;tamil-nadu/Thiruvarur=Tiruvarur;tamil-nadu/Sivaganga=Sivagangai;tamil-nadu/Thiruvellore=Thiruvallur;tamil-nadu/Nagercoil (Kannyiakumari)=Kannyiakumari;tamil-nadu/Kallakuruchi=Kallakurichi;
tamil-nadu/Thirupur=Thiruppur;tamil-nadu/Thirunelveli=Tirunelveli;tamil-nadu/Tenkasi=Thenkasi;tamil-nadu/Chengalpattu=Chengalpet;chhattisgarh/Janjgir=Janjgeer-Champa;chhattisgarh/Koria=Koriya;uttar-pradesh/Khiri (Lakhimpur)=Lakhimpur")
    .Replace("\r", "").Replace("\n", "").Split(';').Select(x => x.Split('=')).ToDictionary(x => x[0], x => x[1], StringComparer.OrdinalIgnoreCase);
  // Same market in two spellings (Thanabhawan, Thanabhavan) gives one key
  static string Key(string s) { s = Regex.Replace(Regex.Replace(s.ToLowerInvariant(), @"\bapmc\b", ""), "[^a-z0-9]", ""); return Regex.Replace(s.Replace("w", "v").Replace("b", "v").Replace("h", ""), @"(.)\1+", "$1"); }
  // A market known only from older days is dropped when the same name has prices elsewhere in the state
  public void Tidy() {
    foreach (var ms in States.Values) {
      var live = new HashSet<string>(ms.Values.Where(m => m.Rows.Count > 0).Select(m => Key(m.Name)));
      foreach (var k in ms.Where(x => x.Value.Rows.Count == 0 && live.Contains(Key(x.Value.Name))).Select(x => x.Key).ToList()) ms.Remove(k);
    }
  }
  // days: label -> true when prices are wanted, false when only market names are
  public void Run(string historyUrl, string todayUrl, Dictionary<string, bool> days) {
    var http = new HttpClient(); http.Timeout = TimeSpan.FromSeconds(120);
    var gate = new SemaphoreSlim(6); var tasks = new List<Task>();
    tasks.Add(Pages(http, gate, todayUrl, "today", true, 5000));
    foreach (var d in days) tasks.Add(Pages(http, gate, historyUrl + "&filters%5BArrival_Date%5D=" + Uri.EscapeDataString(d.Key), d.Key, d.Value, 10000));
    Task.WaitAll(tasks.ToArray());
    // The server often drops a few requests when busy: ask again for the days that failed
    for (int round = 1; round <= 2 && Failed.Count > 0; round++) {
      var again = Failed.ToList(); Failed.Clear(); Thread.Sleep(15000 * round);
      Task.WaitAll(again.Select(l => l == "today" ? Pages(http, gate, todayUrl, l, true, 5000) : Pages(http, gate, historyUrl + "&filters%5BArrival_Date%5D=" + Uri.EscapeDataString(l), l, days[l], 10000)).ToArray());
    }
  }
  // Used when a day is still missing: a price from the previous file stays unless a newer one came
  public void Keep(string slug, string text, DateTime from) {
    int a = text.IndexOf("{m:"), b = text.LastIndexOf("}"); if (a < 0 || b < a) return;
    var js = new JavaScriptSerializer(); js.MaxJsonLength = int.MaxValue;
    var o = (Dictionary<string, object>)js.DeserializeObject(text.Substring(a, b - a + 1).Replace("{m:", "{\"m\":").Replace("],c:[", "],\"c\":[").Replace("],v:[", "],\"v\":[").Replace("],d:[", "],\"d\":[").Replace("],r:[", "],\"r\":["));
    object[] mk = (object[])o["m"], c = (object[])o["c"], v = (object[])o["v"], ds = (object[])o["d"];
    Dictionary<string, MandiMarket> ms; if (!States.TryGetValue(slug, out ms)) States[slug] = ms = new Dictionary<string, MandiMarket>();
    foreach (object[] r in (object[])o["r"]) {
      var d = DateTime.ParseExact((string)ds[(int)r[6]], "dd/MM/yyyy", CultureInfo.InvariantCulture); if (d < from) continue;
      var pair = (object[])mk[(int)r[0]]; string dist = (string)pair[0], name = (string)pair[1], id = Key(dist) + "|" + Key(name); MandiMarket m;
      if (!ms.TryGetValue(id, out m)) ms[id] = m = new MandiMarket { District = dist, Name = name };
      Put(m, new MandiRow { C = (string)c[(int)r[1]], V = (string)v[(int)r[2]], Grade = "", Lo = Convert.ToDouble(r[3]), Hi = Convert.ToDouble(r[4]), Mid = Convert.ToDouble(r[5]), D = d });
    }
  }
  static void Put(MandiMarket m, MandiRow x) {
    string k = x.C.ToLowerInvariant() + "|" + Regex.Replace(x.V.ToLowerInvariant(), "[^a-z0-9]", ""); MandiRow old;
    if (!m.Rows.TryGetValue(k, out old) || x.D > old.D || x.D == old.D && old.Grade != "FAQ" && x.Grade == "FAQ") m.Rows[k] = x;
  }
  async Task Pages(HttpClient http, SemaphoreSlim gate, string url, string label, bool prices, int size) {
    try {
      int total = await Page(http, gate, url, 0, size, prices).ConfigureAwait(false);
      var more = new List<Task<int>>(); for (int o = size; o < total; o += size) more.Add(Page(http, gate, url, o, size, prices));
      await Task.WhenAll(more).ConfigureAwait(false);
    } catch (Exception) { lock (Failed) Failed.Add(label); }
  }
  async Task<int> Page(HttpClient http, SemaphoreSlim gate, string url, int offset, int size, bool prices) {
    for (int attempt = 1; ; attempt++) {
      await gate.WaitAsync().ConfigureAwait(false);
      try {
        var text = await http.GetStringAsync(url + "&limit=" + size + "&offset=" + offset).ConfigureAwait(false);
        var js = new JavaScriptSerializer(); js.MaxJsonLength = int.MaxValue;
        var o = (Dictionary<string, object>)js.DeserializeObject(text);
        Add((object[])o["records"], prices); return Convert.ToInt32(o["total"]);
      } catch (Exception) { if (attempt == 3) throw; } finally { gate.Release(); }
      await Task.Delay(1500 * attempt).ConfigureAwait(false);
    }
  }
  void Add(object[] records, bool prices) {
    lock (States) foreach (Dictionary<string, object> r in records) {
      Read++;
      string st = S(r, "State"), dist = S(r, "District"), mk = S(r, "Market"), f; double mid = N(S(r, "Modal_Price"));
      if (st == "" || mk == "") continue;
      if (Fix.TryGetValue(st, out f)) st = f;

      st = Regex.Replace(st.ToLowerInvariant(), "[^a-z]+", "-");
      if (Renamed.TryGetValue(st + "/" + dist, out f)) dist = f;
      Dictionary<string, MandiMarket> ms; if (!States.TryGetValue(st, out ms)) States[st] = ms = new Dictionary<string, MandiMarket>();
      string id = Key(dist) + "|" + Key(mk); MandiMarket m;
      if (!ms.TryGetValue(id, out m)) ms[id] = m = new MandiMarket { District = dist, Name = mk };
      if (!m.Name.Contains("APMC") && mk.Contains("APMC")) m.Name = mk;
      if (!prices) continue;
      DateTime d; if (mid <= 0 || !DateTime.TryParseExact(S(r, "Arrival_Date"), "dd/MM/yyyy", CultureInfo.InvariantCulture, DateTimeStyles.None, out d)) { Skipped++; continue; }
      int seen; PerDay.TryGetValue(d, out seen); PerDay[d] = seen + 1;
      var x = new MandiRow { C = Regex.Replace(S(r, "Commodity"), @" \(", "("), V = S(r, "Variety"), Grade = S(r, "Grade"), Lo = Math.Round(N(S(r, "Min_Price"))), Hi = Math.Round(N(S(r, "Max_Price"))), Mid = Math.Round(mid), D = d };
      Put(m, x);
    }
  }
  static int Ix(Dictionary<string, int> map, string s) { int i; if (!map.TryGetValue(s, out i)) map[s] = i = map.Count; return i; }
  public string Text(string slug) {
    var js = new JavaScriptSerializer(); js.MaxJsonLength = int.MaxValue;
    var c = new Dictionary<string, int>(); var v = new Dictionary<string, int>(); var d = new Dictionary<string, int>();
    var ms = States[slug].Values.OrderBy(m => m.District, StringComparer.Ordinal).ThenBy(m => m.Name, StringComparer.Ordinal).ToList(); var rows = new StringBuilder();
    for (int i = 0; i < ms.Count; i++) foreach (var r in ms[i].Rows.Values.OrderBy(r => r.C, StringComparer.Ordinal))
      rows.Append(rows.Length > 0 ? "," : "").AppendFormat(CultureInfo.InvariantCulture, "[{0},{1},{2},{3},{4},{5},{6}]", i, Ix(c, r.C), Ix(v, r.V), r.Lo, r.Hi, r.Mid, Ix(d, r.D.ToString("dd/MM/yyyy", CultureInfo.InvariantCulture)));
    return "GS_MANDI(" + js.Serialize(slug) + ",{m:" + js.Serialize(ms.Select(m => new[] { m.District, m.Name })) + ",c:" + js.Serialize(c.Keys) + ",v:" + js.Serialize(v.Keys) + ",d:" + js.Serialize(d.Keys) + ",r:[" + rows + "]});\n";
  }
  public int Count(string slug) { return States[slug].Values.Sum(m => m.Rows.Count); }
  public string Index(IEnumerable<string> slugs) {
    var js = new JavaScriptSerializer(); js.MaxJsonLength = int.MaxValue;
    return "GS_INDEX(" + js.Serialize(slugs.Where(States.ContainsKey).ToDictionary(s => s, s => States[s].Values.GroupBy(m => m.District).ToDictionary(g => g.Key, g => g.Select(m => m.Name).ToArray()))) + ");\n";
  }
}
'@

$api = 'https://api.data.gov.in/resource/{0}?format=json&api-key=' + [uri]::EscapeDataString($key)
# Without a fixed order the server shuffles rows between pages, so some prices never arrive. The two feeds name their sort fields differently.
$order = -join ('State', 'District', 'Market', 'Commodity', 'Variety', 'Grade' | ForEach-Object { "&sort%5B$_%5D=asc" })
$orderToday = -join ('state', 'district', 'market', 'commodity', 'variety', 'grade' | ForEach-Object { "&sort%5B$_.keyword%5D=asc" })
$want = New-Object 'Collections.Generic.Dictionary[string,bool]'
0..($Days - 1) | ForEach-Object { $want[(Get-Date).AddDays(-$_).ToString('dd/MM/yyyy', [Globalization.CultureInfo]::InvariantCulture)] = $true }
$NameDays | ForEach-Object { $want[(Get-Date).AddDays(-$_).ToString('dd/MM/yyyy', [Globalization.CultureInfo]::InvariantCulture)] = $false }
$job = New-Object MandiJob
$job.Run((($api -f '35985678-0d79-46b4-9ed6-6f13308a1d24') + $order), (($api -f '9ef84268-d588-465a-a308-a864a43d0070') + $orderToday), $want)

# Too many days missing would hide newer prices, so nothing is replaced then
$lost = @($job.Failed | Where-Object { $_ -eq 'today' -or $want[$_] })
if ($lost.Count -gt 3 -or $job.States.Count -lt 10) {
    Write-Output "Bhav poore nahi aaye ($($lost.Count) din nahi mile). Internet ya API key dekhein. Purani files waise hi hain."
    exit 1
}

$known = Get-ChildItem (Join-Path $PSScriptRoot 'data') -Filter *.js | Where-Object Name -ne 'central.js' | ForEach-Object BaseName
$out = Join-Path $PSScriptRoot 'mandi'
New-Item -ItemType Directory -Force $out | Out-Null
$utf8 = New-Object Text.UTF8Encoding $false
if ($lost.Count) {
    foreach ($f in $known) { $path = Join-Path $out "$f.js"; if (Test-Path $path) { $job.Keep($f, [IO.File]::ReadAllText($path, $utf8), (Get-Date).Date.AddDays(1 - $Days)) } }
}
$job.Tidy()
$written = 0; $states = 0
foreach ($f in $known) {
    $path = Join-Path $out "$f.js"
    if ($job.States.ContainsKey($f) -and $job.Count($f)) { $written += $job.Count($f); $states++; $text = $job.Text($f) }
    elseif (Test-Path $path) { continue }   # nothing came: keep the last prices, the app shows their date
    else { $text = "GS_MANDI(`"$f`",{m:[],c:[],v:[],d:[],r:[]});`n" }
    [IO.File]::WriteAllText($path, $text, $utf8)
}
[IO.File]::WriteAllText((Join-Path $out 'index.js'), $job.Index([string[]]$known), $utf8)
Write-Output "$written bhav likhe, $states rajya. Padhe: $($job.Read), bina daam wale chhode: $($job.Skipped)."
# Rows received per price date, today's feed included (a day asked for again counts twice): shows by what time a day's prices are complete
Write-Output "Tareekh ke hisaab se: $(($job.PerDay.GetEnumerator() | ForEach-Object { $_.Key.ToString('dd/MM') + '=' + $_.Value }) -join ', ')"
if ($job.Failed.Count) { Write-Output "Ye din nahi mile: $($job.Failed -join ', ')" }
$unknown = @($job.States.Keys | Where-Object { $known -notcontains $_ })
if ($unknown) { Write-Output "Ye rajya app mein nahi mile: $($unknown -join ', ')" }
