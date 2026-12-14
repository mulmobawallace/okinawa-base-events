// ============================================================
// イベントデータ
// 新しいイベントを追加するときは、{ ... } のかたまりを1つコピーして
// 中身を書きかえてください。かたまりの間は「,」（カンマ）で区切ります。
//
// 書き方の例（項目の意味）：
//   type: 祭り / フリーマーケット / オープンハウス / その他
//   status: 予定 / 中止 / 延期 / 日程未発表
//   startDate / endDate: "2027-04-11" のように 年-月-日
//   sourceUrl: 情報元（公式ページ）のURL、checkedAt: 最後に公式情報を確認した日
// ============================================================

const EVENTS = [
  // ---- ここから「日程未発表」のイベント ----
  // 正式発表されたら startDate/endDate に本当の日付を入れ、status を "予定" に変える
  {
    id: "2027-hansen",
    title: "キャンプ・ハンセン・フェスティバル",
    type: "祭り",
    base: "キャンプ・ハンセン",
    status: "日程未発表",
    expected: "2027年2月ごろ",           // 画面に表示する目安
    startDate: "2027-02-01",        // 並び順用：目安の月の初日
    endDate: "2027-02-28",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は2月14・15日に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-schwab",
    title: "キャンプ・シュワブ・フェスティバル",
    type: "祭り",
    base: "キャンプ・シュワブ",
    status: "日程未発表",
    expected: "2027年3月ごろ",           // 画面に表示する目安
    startDate: "2027-03-01",        // 並び順用：目安の月の初日
    endDate: "2027-03-31",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は3月28日に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-americafest",
    title: "嘉手納アメリカフェスト",
    type: "オープンハウス",
    base: "嘉手納基地",
    status: "日程未発表",
    expected: "2027年4月ごろ",           // 画面に表示する目安
    startDate: "2027-04-01",        // 並び順用：目安の月の初日
    endDate: "2027-04-30",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は4月11・12日に開催。航空機の展示が人気の大型イベント。",
    sourceUrl: "https://www.kadena.af.mil/America-Fest",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-whitebeach",
    title: "ホワイトビーチ・フェスティバル",
    type: "祭り",
    base: "ホワイトビーチ",
    status: "日程未発表",
    expected: "2027年4月ごろ",
    startDate: "2027-04-01",
    endDate: "2027-04-30",
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（2026年は身分証の提示と手荷物検査あり）",
    banned: "",
    parking: "",
    fee: "",
    summary: "米海軍と海上自衛隊の共催。2026年は4月25・26日に開催され、一般公開。艦船の見学（できる場合のみ）や展示、屋台など。",
    sourceUrl: "https://www.dvidshub.net/news/562834/cfao-and-jmsdf-host-white-beach-festival-2026",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-courtney",
    title: "キャンプ・コートニー・フェスティバル",
    type: "祭り",
    base: "キャンプ・コートニー",
    status: "日程未発表",
    expected: "2027年4月ごろ",           // 画面に表示する目安
    startDate: "2027-04-01",        // 並び順用：目安の月の初日
    endDate: "2027-04-30",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は4月18日に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-flightline",
    title: "普天間フライトラインフェア",
    type: "オープンハウス",
    base: "普天間飛行場",
    status: "日程未発表",
    expected: "2027年5月ごろ",           // 画面に表示する目安
    startDate: "2027-05-01",        // 並び順用：目安の月の初日
    endDate: "2027-05-31",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は5月9・10日に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-kinser",
    title: "キャンプ・キンザー・フェスティバル",
    type: "祭り",
    base: "キャンプ・キンザー",
    status: "日程未発表",
    expected: "2027年6月ごろ",           // 画面に表示する目安
    startDate: "2027-06-01",        // 並び順用：目安の月の初日
    endDate: "2027-06-30",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は6月13・14日に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2027-foster",
    title: "フォスター・フェスティバル",
    type: "祭り",
    base: "キャンプ・フォスター",
    status: "日程未発表",
    expected: "2027年7月ごろ",           // 画面に表示する目安
    startDate: "2027-07-01",        // 並び順用：目安の月の初日
    endDate: "2027-07-31",          // 目安の月の末日（過ぎると「終了」扱い）
    time: "",
    gate: "",
    entry: "発表後に追記します。",
    bring: "写真付き身分証（例年必要）",
    banned: "",
    parking: "",
    fee: "",
    summary: "2026年は7月4・5日（米国独立記念日）に開催。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/festivals",
    checkedAt: "2026-12-14"
  },
  {
    id: "2026-comiccon",
    title: "コミコン沖縄",
    type: "その他",
    base: "キャンプ・フォスター",
    status: "予定",
    startDate: "2026-12-06",
    endDate: "2026-12-06",
    time: "10:00〜17:00",
    gate: "",
    entry: "日本国籍の方・米国籍の方・DoD IDカード保持者が対象。その他の国籍の方はキャンプ・バトラー基地パス事務所（098-970-7519）に要問い合わせ。",
    bring: "",
    banned: "",
    parking: "日本人・SOFA以外の方は国道58号沿いのキャンプ・フォスター・フリーマーケット駐車場を利用。",
    fee: "無料（入場券不要）。早期入場などが付く有料の「ゴールドパス」もあり。",
    summary: "キャンプ・フォスターのフィールドハウス、コミュニティセンターなど複数会場で開かれるポップカルチャーのイベント。来場者バッジは先着順で無料配布。",
    sourceUrl: "https://www.okinawa.usmc-mccs.org/dining-entertainment/entertainment-events/comic-con",
    checkedAt: "2026-12-07"
  },
  // ---- ここから「フリーマーケット」（2026年の過去分を含む） ----
  // 日程は民間サイト（okinawa-move.com / t-kutikomi.com）の掲載情報による。公式ページでは日程表を確認できていない。
  { id: "fm-foster-20260103", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-01-03", endDate: "2026-01-04", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260117", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-01-17", endDate: "2026-01-18", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260124", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-01-24", endDate: "2026-01-25", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260221", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-02-21", endDate: "2026-02-21", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260228", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-02-28", endDate: "2026-02-28", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260308", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-03-08", endDate: "2026-03-08", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260405", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-04-05", endDate: "2026-04-05", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260425", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-04-25", endDate: "2026-04-26", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260502", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-05-02", endDate: "2026-05-03", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260516", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-05-16", endDate: "2026-05-17", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260607", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-06-07", endDate: "2026-06-07", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260627", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-06-27", endDate: "2026-06-28", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260718", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-07-18", endDate: "2026-07-19", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260815", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-08-15", endDate: "2026-08-16", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20260919", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-09-19", endDate: "2026-09-20", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-foster-20261107", title: "キャンプ・フォスター フリーマーケット", type: "フリーマーケット", base: "キャンプ・フォスター", status: "予定", startDate: "2026-11-07", endDate: "2026-11-08", time: "9:00〜12:00", gate: "国道58号線沿いの入口（民間サイトによる）", entry: "写真付きの身分証（運転免許証など）が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260110", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-01-10", endDate: "2026-01-11", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260207", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-02-07", endDate: "2026-02-08", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260314", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-03-14", endDate: "2026-03-14", time: "7:00〜10:00（民間サイトによる）", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程・時間は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260725", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-07-25", endDate: "2026-07-26", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260822", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-08-22", endDate: "2026-08-23", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20260926", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-09-26", endDate: "2026-09-27", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20261024", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-10-24", endDate: "2026-10-25", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" },
  { id: "fm-courtney-20261121", title: "キャンプ・コートニー フリーマーケット", type: "フリーマーケット", base: "キャンプ・コートニー", status: "予定", startDate: "2026-11-21", endDate: "2026-11-22", time: "9:00〜12:00", gate: "ゲート12（PXゲート）付近（民間サイトによる）", entry: "写真付きの身分証が必要とされています（情報元により異なる）。", bring: "現金（米ドル・日本円）", fee: "来場無料（情報元による）", summary: "基地内で定期開催されるフリーマーケット。日程は民間サイトの情報（公式ページでは未確認）。", sourceUrl: "https://www.okinawa.usmc-mccs.org/shopping-services/flea-market", checkedAt: "2026-12-12" }
];
