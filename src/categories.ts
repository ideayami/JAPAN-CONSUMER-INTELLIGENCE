export interface CategoryItem { name: string; summary: string; sourceName: string; sourceUrl: string }
export const RECALL_CATEGORIES: CategoryItem[] = [
 {
  "name": "家電製品",
  "summary": "消費者庁リコール情報サイトのトップに家電製品の回収・使用中止が日付付きで掲載されていることを確認した。欠陥等による回収、改修、注意喚起を一元的に集約する仕組みである。",
  "sourceName": "消費者庁リコール情報サイト",
  "sourceUrl": "https://www.recall.caa.go.jp/index.php"
 },
 {
  "name": "自動車・自転車",
  "summary": "国土交通省は自動車、タイヤ、チャイルドシートの不具合情報を収集し、リコール判断の参考にしていることを確認した。自転車は経済産業省のリコール製品別情報で乗物・乗物用品に含まれるため、自動車と自転車で所管が分かれる点に注意が必要である。",
  "sourceName": "国土交通省 自動車不具合情報ホットライン",
  "sourceUrl": "https://renrakuda.mlit.go.jp/renrakuda/hotline.html"
 },
 {
  "name": "子ども用品",
  "summary": "経済産業省のリコール情報に玩具・乳幼児用品の区分があり、ベビーカー、玩具、子供服が具体例として示されていることを確認した。子ども用品単独の消費者庁分類は確認できなかったため、経済産業省の区分を出典とした。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "玩具",
  "summary": "経済産業省の玩具・乳幼児用品ページに玩具のリコール日、製品名、実施事業者が一覧化されていることを確認した。パーツ脱落による誤飲のおそれなど、理由が個別案件で示される。",
  "sourceName": "経済産業省 リコール情報 玩具・乳幼児用品",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/baby.html"
 },
 {
  "name": "日用品",
  "summary": "経済産業省のリコール情報には家庭用電気製品、台所・浴室用品、家具・住宅用品、身のまわり品などの区分があることを確認した。日用品という単一の公式分類は確認できなかったため、製品別情報の総合ページを出典とした。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "食品",
  "summary": "消費者庁リコール情報サイトに食料品の返金・回収が掲載されていることを確認した。食品衛生や表示違反による回収は関係行政機関の情報も集約される仕組みである。",
  "sourceName": "消費者庁リコール情報サイト",
  "sourceUrl": "https://www.recall.caa.go.jp/index.php"
 },
 {
  "name": "医療・健康関連製品",
  "summary": "PMDAの医薬品等の回収に関する情報に医療機器の回収が掲載年月日、一般名、販売名、製造販売業者等とともに一覧化されていることを確認した。健康食品など医療機器以外の健康関連製品はこのページの対象外であるため、範囲を分けて表示する必要がある。",
  "sourceName": "PMDA 医薬品等の回収に関する情報",
  "sourceUrl": "https://www.info.pmda.go.jp/kaisyuu/rcidx26-2k.html"
 },
 {
  "name": "住宅設備",
  "summary": "経済産業省のリコール製品別情報に燃焼器具としてストーブ、給湯器、ふろがま、家具・住宅用品として椅子などが示されていることを確認した。住宅設備という単一の公式分類は確認できなかったため、製品別情報の総合ページを出典とした。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "電子機器",
  "summary": "経済産業省のリコール情報にリチウム電池使用製品、ACアダプター、照明器具などが家庭用電気製品の具体例として示されていることを確認した。電子機器単独の公式分類は確認できなかったため、家庭用電気製品を含む総合ページを出典とした。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "その他の消費者向け製品",
  "summary": "消費者庁リコール情報サイトは、関係行政機関等が公表する情報や事業者から提供のあった消費者向け商品の是正措置を集約すると説明していることを確認した。分類に当てはまらない製品はこの総合サイトで検索する前提とする。",
  "sourceName": "消費者庁リコール情報サイト このサイトについて",
  "sourceUrl": "https://www.recall.caa.go.jp/about/index.php"
 }
];
export const ACCIDENT_CATEGORIES: CategoryItem[] = [
 {
  "name": "発火・火災",
  "summary": "消費者庁の報道資料一覧に、リチウム電池内蔵充電器などで火災等が発生した重大製品事故の公表が繰り返し掲載されていることを確認した。リコール製品による火災も区別して公表されている。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "感電",
  "summary": "NITEの注意喚起資料で、電源コードを傷めると発煙、発火または感電のおそれがあると説明されていることを確認した。感電だけを集めた公式分類ページは確認できなかったため、製品事故検索ツールへの案内を含む資料を出典とした。",
  "sourceName": "NITE 注意喚起資料",
  "sourceUrl": "https://www.nite.go.jp/data/000156554.pdf"
 },
 {
  "name": "やけど",
  "summary": "NITEが電気あんか、カイロ、電気マットによる低温やけどや発煙・焼損の事故事例を紹介し、注意を呼びかけていることを確認した。温かいと感じる程度の温度でも長時間接触で低温やけどに至る点が説明されている。",
  "sourceName": "NITE 注意喚起資料",
  "sourceUrl": "https://www.nite.go.jp/data/000156554.pdf"
 },
 {
  "name": "破損・破裂",
  "summary": "経済産業省のリコール情報では、欠陥や不具合により安全上問題が生じる可能性がある製品について回収や修理の情報を提供していることを確認した。破損・破裂だけの公式分類ページは確認できなかったため、リコール総合ページを出典とし、個別案件で理由を確認する必要がある。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "転倒・挟み込み",
  "summary": "NITE SAFE-Liteは製品事故情報とリコール情報を検索できるツールであり、製品名で関連事故を調べられることを確認した。転倒・挟み込みだけの公式分類ページは確認できなかったため、検索ツールの案内ページを出典とした。",
  "sourceName": "NITE SAFE-Lite",
  "sourceUrl": "https://www.nite.go.jp/jiko/jikojohou/safe-lite.html"
 },
 {
  "name": "誤飲・窒息",
  "summary": "経済産業省の玩具リコールでは、パーツが外れて子どもが誤飲するおそれを理由とする回収が掲載されていることを確認した。窒息を含む誤飲事故だけの公式分類ページは確認できなかったため、玩具・乳幼児用品のリコール一覧を出典とした。",
  "sourceName": "経済産業省 リコール情報 玩具・乳幼児用品",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/baby.html"
 },
 {
  "name": "食品関連事故",
  "summary": "消費者庁の報道資料一覧には食品表示や食物アレルギーに関する公表が掲載されていることを確認した。食品関連事故だけを集めた単一の公式分類ページは確認できなかったため、報道資料の総合一覧を出典とし、個別公表で内容を確認する必要がある。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "子ども用品の事故",
  "summary": "経済産業省のリコール情報に玩具・乳幼児用品の区分があり、ベビーカーや子供服などが含まれることを確認した。事故とリコールは別概念であるため、事故事例はNITE SAFE-Lite等で別途確認する必要がある。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "その他の製品事故",
  "summary": "NITE SAFE-Liteは事故情報の検索とリコール情報の検索を統合した製品事故情報の検索ツールであることを確認した。分類に当てはまらない事故は製品名で検索する前提とする。",
  "sourceName": "NITE SAFE-Lite",
  "sourceUrl": "https://www.nite.go.jp/jiko/jikojohou/safe-lite.html"
 }
];
export const TROUBLE_CATEGORIES: CategoryItem[] = [
 {
  "name": "訪問販売",
  "summary": "消費者庁の説明では、訪問販売は事業者が消費者の自宅に訪問して商品や権利の販売又は役務の提供を行う取引で、キャッチセールスやアポイントメントセールスを含むことを確認した。特定商取引法で事業者のルールとクーリング・オフ等の消費者保護が定められている。",
  "sourceName": "消費者庁 悪質商法などから消費者を守る",
  "sourceUrl": "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html"
 },
 {
  "name": "電話勧誘",
  "summary": "消費者庁の説明では、電話勧誘販売は事業者が電話で勧誘を行い申込みを受ける取引であることを確認した。電話を一旦切った後に郵便や電話等で申込む場合も該当するとされている。",
  "sourceName": "消費者庁 悪質商法などから消費者を守る",
  "sourceUrl": "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html"
 },
 {
  "name": "定期購入",
  "summary": "国民生活センターは通信販売での定期購入に関する相談が多く寄せられ、低価格を強調する販売サイトへの警戒を呼びかけていることを確認した。最終確認画面で継続期間、購入回数、総額、解約条件を確認するよう案内されている。",
  "sourceName": "国民生活センター 定期購入トラブル注意喚起",
  "sourceUrl": "https://www.kokusen.go.jp/pdf/n-20230315_4.pdf"
 },
 {
  "name": "偽通販サイト",
  "summary": "国民生活センターの消費者トラブル総括で、偽通販サイトが悪質事業者によるトラブルの例として挙げられ、返金を口実にLINEへ誘導する二次被害も指摘されていることを確認した。偽通販サイトだけの常設分類ページは確認できなかったため、この総括資料を出典とした。",
  "sourceName": "国民生活センター 消費者トラブル総括",
  "sourceUrl": "https://www.kokusen.go.jp/wko/pdf/wko-202601_03.pdf"
 },
 {
  "name": "高額請求",
  "summary": "国民生活センターの総括では点検商法やレスキュー商法で高額な契約をさせる手口が指摘されていることを確認した。高額請求という単一の公式分類ページは確認できなかったため、関連する手口を扱う総括資料を出典とした。",
  "sourceName": "国民生活センター 消費者トラブル総括",
  "sourceUrl": "https://www.kokusen.go.jp/wko/pdf/wko-202601_03.pdf"
 },
 {
  "name": "副業・投資関連",
  "summary": "金融庁は未公開株やファンドなどの勧誘について、入金・送金後に連絡が取れなくなるなど詐欺的商法の可能性が高いものへの注意を呼びかけていることを確認した。副業一般を扱う公式分類ページは確認できなかったため、投資勧誘の注意喚起を出典とし、副業は範囲外であることを明記する必要がある。",
  "sourceName": "金融庁 詐欺的な投資勧誘等にご注意ください",
  "sourceUrl": "https://www.fsa.go.jp/ordinary/chuui/attention.html"
 },
 {
  "name": "点検商法",
  "summary": "国民生活センターの総括で、無料点検を装って不安をあおり契約させる点検商法や分電盤の点検商法の増加が指摘されていることを確認した。高齢者宅を狙う事例が多い点も示されている。",
  "sourceName": "国民生活センター 消費者トラブル総括",
  "sourceUrl": "https://www.kokusen.go.jp/wko/pdf/wko-202601_03.pdf"
 },
 {
  "name": "不当な契約",
  "summary": "消費者庁は特定商取引法が訪問販売や通信販売等のトラブルを生じやすい取引類型を対象に、事業者のルールと消費者の解除・取消し等のルールを定めていると説明していることを確認した。不当な契約一般の単一分類ページは確認できなかったため、この制度説明を出典とした。",
  "sourceName": "消費者庁 悪質商法などから消費者を守る",
  "sourceUrl": "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html"
 },
 {
  "name": "解約・返金",
  "summary": "消費者庁の通信販売広告Q&Aでは、通信販売にクーリング・オフの規定はなく、返品特約がある場合はその特約に従うことが説明されていることを確認した。特約がない場合は商品引渡しから8日以内の撤回・解除等のルールが示されている。",
  "sourceName": "消費者庁 特定商取引法ガイド 通信販売広告Q&A",
  "sourceUrl": "https://www.no-trouble.caa.go.jp/qa/advertising.html"
 },
 {
  "name": "偽広告・誇大広告",
  "summary": "消費者庁の報道資料一覧に景品表示法に基づく措置命令や課徴金納付命令の公表が掲載されていることを確認した。偽広告と誇大広告を分けた公式分類ページは確認できなかったため、表示に関する処分公表を含む総合一覧を出典とした。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "チケット・旅行関連",
  "summary": "チケット・旅行関連だけを扱う消費者庁や国民生活センターの常設分類ページは今回確認できなかった。そのため、消費者トラブル全般の相談窓口である全国の消費生活センター等の案内を出典とし、個別案件は相談窓口で確認する前提とする。",
  "sourceName": "国民生活センター 全国の消費生活センター等",
  "sourceUrl": "https://www.kokusen.go.jp/map/index.html"
 },
 {
  "name": "高齢者を狙った消費者被害",
  "summary": "国民生活センターは、高齢者はお金、健康、孤独の不安を持ち、悪質業者が不安をあおって財産を狙うと説明していることを確認した。電話勧誘販売や家庭訪販による被害にあいやすい特徴も示されている。",
  "sourceName": "国民生活センター 高齢者の消費者被害",
  "sourceUrl": "https://www.kokusen.go.jp/soudan_now/data/koureisha.html"
 }
];
export const ACTION_CATEGORIES: CategoryItem[] = [
 {
  "name": "業務停止命令",
  "summary": "内閣府消費者委員会の資料で、特定商取引法に基づき業務の全部または一部を停止することを命ずる業務停止命令が説明されていることを確認した。消費者庁の報道資料一覧でも特定商取引法違反事業者に対する行政処分が公表されている。",
  "sourceName": "内閣府消費者委員会 資料",
  "sourceUrl": "https://www.cao.go.jp/consumer/history/07/kabusoshiki/torihiki_rule/doc/035_220329_shiryou2_1.pdf"
 },
 {
  "name": "業務改善命令",
  "summary": "業務改善命令という名称の消費者分野の常設分類ページは今回確認できなかった。関連する指示処分や業務停止命令は特定商取引法の制度として説明されているため、その資料を出典とし、名称の使い分けは個別処分で確認する必要がある。",
  "sourceName": "内閣府消費者委員会 資料",
  "sourceUrl": "https://www.cao.go.jp/consumer/history/07/kabusoshiki/torihiki_rule/doc/035_220329_shiryou2_1.pdf"
 },
 {
  "name": "指示処分",
  "summary": "内閣府消費者委員会の資料で、特定商取引法に基づく指示は違反の是正や購入者等の利益保護のための措置をとるべきことを指示するものと説明されていることを確認した。業務停止命令とは別の行政手法として整理されている。",
  "sourceName": "内閣府消費者委員会 資料",
  "sourceUrl": "https://www.cao.go.jp/consumer/history/07/kabusoshiki/torihiki_rule/doc/035_220329_shiryou2_1.pdf"
 },
 {
  "name": "措置命令",
  "summary": "消費者庁の報道資料一覧に景品表示法に基づく措置命令の公表が掲載されていることを確認した。不当表示の差止めや再発防止等を命じる処分として個別案件ごとに公表される。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "課徴金納付命令",
  "summary": "消費者庁の報道資料一覧に景品表示法に基づく課徴金納付命令の公表が掲載されていることを確認した。公正取引委員会の説明でも、違反行為に対して課徴金を国庫に納めるよう命じる行政処分として説明されている。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "登録・許可に関する処分",
  "summary": "金融庁は無登録・無免許等で事業を行っている者への注意を呼びかけていることを確認した。登録・許可に関する処分だけを集めた消費者分野の常設分類ページは確認できなかったため、この注意喚起を出典とし、処分の有無は所管機関の公表で確認する必要がある。",
  "sourceName": "金融庁 詐欺的な投資勧誘等にご注意ください",
  "sourceUrl": "https://www.fsa.go.jp/ordinary/chuui/attention.html"
 },
 {
  "name": "公的機関による注意喚起",
  "summary": "内閣府消費者委員会の資料で、消費者庁は消費者被害の発生又は拡大の防止のために必要があると認めるときに消費者への注意喚起を行うと説明されていることを確認した。注意喚起は行政処分とは区別して表示する必要がある。",
  "sourceName": "内閣府消費者委員会 資料",
  "sourceUrl": "https://www.cao.go.jp/consumer/history/07/kabusoshiki/torihiki_rule/doc/035_220329_shiryou2_1.pdf"
 }
];
export const SUPPORT_CATEGORIES: CategoryItem[] = [
 {
  "name": "消費生活センター",
  "summary": "国民生活センターは、消費生活センター等では商品やサービスなど消費生活全般に関する苦情や問合せを専門の相談員が受け付け、公正な立場で処理にあたっていると説明していることを確認した。全国の窓口は消費者トラブル解決ナビで案内されている。",
  "sourceName": "国民生活センター 全国の消費生活センター等",
  "sourceUrl": "https://www.kokusen.go.jp/map/index.html"
 },
 {
  "name": "消費者ホットライン188",
  "summary": "政府広報オンラインは、188は最寄りの消費生活センターや消費生活相談窓口につながる全国共通の3桁番号であると説明していることを確認した。相談は無料だがナビダイヤルの通話料がかかる点も示されている。",
  "sourceName": "政府広報オンライン 消費者ホットライン188",
  "sourceUrl": "https://www.gov-online.go.jp/useful/article/201807/1.html"
 },
 {
  "name": "国民生活センター",
  "summary": "国民生活センターは各地センターからの経由相談への助言や共同処理、高度専門相談、バックアップ相談、休日相談を行っていることを確認した。越境消費者センターや訪日観光客消費者ホットラインも案内されている。",
  "sourceName": "国民生活センター 相談",
  "sourceUrl": "https://www.kokusen.go.jp/hello/data/soudan.html"
 },
 {
  "name": "自治体の相談窓口",
  "summary": "政府広報オンラインは、平日は近くの消費生活センターや市区町村の消費生活相談窓口につながり、市区町村の窓口が開所していない場合は都道府県のセンター等につながる場合があると説明していることを確認した。自治体ごとの窓口一覧はこのページでは確認できなかったため、188の案内を出典とした。",
  "sourceName": "政府広報オンライン 消費者ホットライン188",
  "sourceUrl": "https://www.gov-online.go.jp/useful/article/201807/1.html"
 },
 {
  "name": "食品安全相談窓口",
  "summary": "厚生労働省は輸入食品に関するご意見・情報の窓口としてメール、ファクシミリ、郵送の連絡先を案内していることを確認した。食品安全全般の単一相談窓口は確認できなかったため、輸入食品の窓口であることを明記して出典とした。",
  "sourceName": "厚生労働省 輸入食品の安全を守るために",
  "sourceUrl": "https://www.mhlw.go.jp/topics/yunyu/iken/"
 },
 {
  "name": "製品事故相談窓口",
  "summary": "NITE SAFE-Liteは製品事故情報とリコール情報の検索ツールであり、個々の事故情報の問い合わせ先も案内されていることを確認した。消費者からの製品事故相談をNITEが直接受け付ける窓口かどうかはこのページでは確認できなかったため、検索と問い合わせ案内の範囲で表示する必要がある。",
  "sourceName": "NITE SAFE-Lite",
  "sourceUrl": "https://www.nite.go.jp/jiko/jikojohou/safe-lite.html"
 },
 {
  "name": "多重債務相談窓口",
  "summary": "政府広報の資料で、全国各地に無料の多重債務相談窓口があり、収入や借金の状況を聞いて債務整理の方法を説明し、必要に応じて弁護士会や法テラス等を紹介すると説明されていることを確認した。相談内容の秘密は厳守されるとされている。",
  "sourceName": "政府広報オンライン 資料",
  "sourceUrl": "https://www.gov-online.go.jp:443/video/cao/dl/public_html/gov/pdf/katsuji/tenjidaikatsuji202109.pdf"
 },
 {
  "name": "高齢者・障害者向け相談窓口",
  "summary": "国民生活センターの高齢者の消費者被害ページでは高齢者に多いトラブル事例や手口が整理されていることを確認した。障害者向けの専用窓口は今回確認できなかったため、高齢者向け情報であることを明記し、障害者向けは未確認として扱う必要がある。",
  "sourceName": "国民生活センター 高齢者の消費者被害",
  "sourceUrl": "https://www.kokusen.go.jp/soudan_now/data/koureisha.html"
 },
 {
  "name": "外国語対応相談窓口",
  "summary": "国民生活センターは訪日観光客消費者ホットラインで三者間通訳サービスを利用し、多言語による相談を受け付けていると説明していることを確認した。対象は日本滞在中の観光客が中心であるため、在住外国人向けかどうかは個別に確認する必要がある。",
  "sourceName": "国民生活センター 相談",
  "sourceUrl": "https://www.kokusen.go.jp/hello/data/soudan.html"
 }
];
export const KNOWLEDGE_CATEGORIES: CategoryItem[] = [
 {
  "name": "契約時の注意点",
  "summary": "消費者庁は特定商取引法がトラブルを生じやすい取引類型を対象に事業者のルールとクーリング・オフ等の消費者保護を定めていると説明していることを確認した。契約前に取引類型と書面交付、解除条件を確認する前提とする。",
  "sourceName": "消費者庁 悪質商法などから消費者を守る",
  "sourceUrl": "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html"
 },
 {
  "name": "通信販売の注意点",
  "summary": "消費者庁の通信販売広告Q&Aでは、広告や最終確認画面で販売価格、支払時期、引渡時期、返品特約等を表示する必要があることが説明されていることを確認した。通信販売にはクーリング・オフの規定がない点も明記されている。",
  "sourceName": "消費者庁 特定商取引法ガイド 通信販売広告Q&A",
  "sourceUrl": "https://www.no-trouble.caa.go.jp/qa/advertising.html"
 },
 {
  "name": "定期購入の確認方法",
  "summary": "国民生活センターは、定期購入が条件になっていないか、継続期間や購入回数、支払総額、解約の連絡手段と条件を最終確認画面で確認するよう案内していることを確認した。低価格を強調したり注文を急がせたりするサイトでは特に警戒が必要とされている。",
  "sourceName": "国民生活センター 定期購入トラブル注意喚起",
  "sourceUrl": "https://www.kokusen.go.jp/pdf/n-20230315_4.pdf"
 },
 {
  "name": "返品・交換の基本",
  "summary": "消費者庁の通信販売広告Q&Aでは、返品特約が明瞭に表示されている場合はその特約に従い、特約がない場合の撤回・解除のルールが説明されていることを確認した。交換についてはこのページで確認できなかったため、返品の範囲で表示する必要がある。",
  "sourceName": "消費者庁 特定商取引法ガイド 通信販売広告Q&A",
  "sourceUrl": "https://www.no-trouble.caa.go.jp/qa/advertising.html"
 },
 {
  "name": "クーリングオフ制度",
  "summary": "消費者庁は、クーリング・オフは契約の申込み又は締結の後に法律で決められた書面を受け取ってから一定期間内に無条件で解約することと説明していることを確認した。訪問販売等は8日間、連鎖販売取引等は20日間で、通信販売には規定がないとされている。",
  "sourceName": "消費者庁 悪質商法などから消費者を守る",
  "sourceUrl": "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html"
 },
 {
  "name": "製品安全表示",
  "summary": "経済産業省のリコール情報では製品別区分と具体例が示され、安全上問題が生じる可能性がある製品の回収や修理の情報が提供されていることを確認した。PSCマーク等の安全表示そのものの公式説明ページは今回確認できなかったため、表示の意味は未確認として扱い、リコール確認の入口として出典とした。",
  "sourceName": "経済産業省 製品安全ガイド リコール情報",
  "sourceUrl": "https://www.meti.go.jp/product_safety/recall/index.html"
 },
 {
  "name": "食品表示の確認方法",
  "summary": "消費者庁のアレルギー表示資料では、特定原材料を含む旨の表示が義務付けられ、個別表示と一括表示の例が示されていることを確認した。原材料名やアレルゲンの表示を確認する際の基礎資料として使える。",
  "sourceName": "消費者庁 アレルギー表示について",
  "sourceUrl": "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_250626_01.pdf"
 },
 {
  "name": "詐欺的な勧誘の見分け方",
  "summary": "金融庁は、未公開株やファンドなどの勧誘で入金・送金後に連絡が取れなくなるなど詐欺的商法の可能性が高いものへの注意を呼びかけていることを確認した。無登録・無免許等で事業を行っている者への注意も示されている。",
  "sourceName": "金融庁 詐欺的な投資勧誘等にご注意ください",
  "sourceUrl": "https://www.fsa.go.jp/ordinary/chuui/attention.html"
 },
 {
  "name": "個人情報提供時の注意",
  "summary": "個人情報保護委員会は大規模な漏えい等事案を踏まえた対応について注意喚起を行い、安全管理措置や不要となった個人データの消去に触れていることを確認した。消費者個人が提供時に注意すべき点をまとめたページは今回確認できなかったため、事業者向け注意喚起であることを明記する必要がある。",
  "sourceName": "個人情報保護委員会 注意喚起",
  "sourceUrl": "https://www.ppc.go.jp/files/pdf/261007_houdou.pdf"
 },
 {
  "name": "高齢者・子どもの被害対策",
  "summary": "国民生活センターは高齢者の消費者被害について、お金、健康、孤独の不安を悪質業者があおる手口を説明していることを確認した。子ども向けの被害対策はこのページで確認できなかったため、高齢者向けであることを明記し、子ども向けは別途確認が必要である。",
  "sourceName": "国民生活センター 高齢者の消費者被害",
  "sourceUrl": "https://www.kokusen.go.jp/soudan_now/data/koureisha.html"
 }
];
export const ALERT_SOURCES: CategoryItem[] = [
 {
  "name": "消費者庁",
  "summary": "消費者庁の報道資料一覧には重大製品事故、行政処分、措置命令、課徴金納付命令、食品表示などに関する公表が日付順に掲載されていることを確認した。注意喚起と処分公表が混在するため、種別を分けて表示する必要がある。",
  "sourceName": "消費者庁 報道資料 2026年度",
  "sourceUrl": "https://www.caa.go.jp/notice/release/2026/"
 },
 {
  "name": "国民生活センター",
  "summary": "国民生活センターは相談窓口の案内や高齢者の消費者被害、定期購入トラブルなどの注意喚起を公表していることを確認した。全国の消費生活センター等への案内も行われている。",
  "sourceName": "国民生活センター 全国の消費生活センター等",
  "sourceUrl": "https://www.kokusen.go.jp/map/index.html"
 },
 {
  "name": "NITE",
  "summary": "NITE SAFE-Liteは製品事故情報とリコール情報を検索できるツールであることを確認した。NITEは製品事故の注意喚起資料も公表している。",
  "sourceName": "NITE SAFE-Lite",
  "sourceUrl": "https://www.nite.go.jp/jiko/jikojohou/safe-lite.html"
 },
 {
  "name": "警察庁（特殊詐欺）",
  "summary": "警察庁のSOS47特殊詐欺対策ページには注意喚起・お知らせやニセ警察詐欺への注意が掲載されていることを確認した。特殊詐欺の発生状況や対策も案内されている。",
  "sourceName": "警察庁 SOS47特殊詐欺対策ページ",
  "sourceUrl": "https://www.npa.go.jp/bureau/safetylife/sos47/index.html?1764318105"
 },
 {
  "name": "金融庁",
  "summary": "金融庁は詐欺的な投資勧誘や無登録・無免許等で事業を行っている者への注意を呼びかけていることを確認した。金融庁の名をかたる詐欺への注意も示されている。",
  "sourceName": "金融庁 詐欺的な投資勧誘等にご注意ください",
  "sourceUrl": "https://www.fsa.go.jp/ordinary/chuui/attention.html"
 },
 {
  "name": "個人情報保護委員会",
  "summary": "個人情報保護委員会は大規模な漏えい等事案を踏まえた対応について注意喚起を公表していることを確認した。主に個人情報取扱事業者向けの内容であるため、消費者向け情報源として使う場合は対象を明記する必要がある。",
  "sourceName": "個人情報保護委員会 注意喚起",
  "sourceUrl": "https://www.ppc.go.jp/files/pdf/261007_houdou.pdf"
 }
];
export interface RegionStat { prefecture: string; centers: number; spendYear: number; spend: number | null; retailYear: number; retail: number | null }
export const REGION_STATS: RegionStat[] = [
 {
  "prefecture": "北海道",
  "centers": 82,
  "spendYear": 2024,
  "spend": 268553,
  "retailYear": 2023,
  "retail": 6886659
 },
 {
  "prefecture": "青森県",
  "centers": 8,
  "spendYear": 2024,
  "spend": 246120,
  "retailYear": 2023,
  "retail": 1488713
 },
 {
  "prefecture": "岩手県",
  "centers": 14,
  "spendYear": 2024,
  "spend": 308292,
  "retailYear": 2023,
  "retail": 1356761
 },
 {
  "prefecture": "宮城県",
  "centers": 29,
  "spendYear": 2024,
  "spend": 302588,
  "retailYear": 2023,
  "retail": 3001737
 },
 {
  "prefecture": "秋田県",
  "centers": 20,
  "spendYear": 2024,
  "spend": 277388,
  "retailYear": 2023,
  "retail": 1121180
 },
 {
  "prefecture": "山形県",
  "centers": 20,
  "spendYear": 2024,
  "spend": 296155,
  "retailYear": 2023,
  "retail": 1251270
 },
 {
  "prefecture": "福島県",
  "centers": 16,
  "spendYear": 2024,
  "spend": 297796,
  "retailYear": 2023,
  "retail": 2242371
 },
 {
  "prefecture": "茨城県",
  "centers": 43,
  "spendYear": 2024,
  "spend": 334696,
  "retailYear": 2023,
  "retail": 3174904
 },
 {
  "prefecture": "栃木県",
  "centers": 21,
  "spendYear": 2024,
  "spend": 308993,
  "retailYear": 2023,
  "retail": 2379695
 },
 {
  "prefecture": "群馬県",
  "centers": 20,
  "spendYear": 2024,
  "spend": 313845,
  "retailYear": 2023,
  "retail": 2397533
 },
 {
  "prefecture": "埼玉県",
  "centers": 57,
  "spendYear": 2024,
  "spend": 294957,
  "retailYear": 2023,
  "retail": 7752884
 },
 {
  "prefecture": "千葉県",
  "centers": 35,
  "spendYear": 2024,
  "spend": 335732,
  "retailYear": 2023,
  "retail": 6786875
 },
 {
  "prefecture": "東京都",
  "centers": 51,
  "spendYear": 2024,
  "spend": 344935,
  "retailYear": 2023,
  "retail": 22398928
 },
 {
  "prefecture": "神奈川県",
  "centers": 23,
  "spendYear": 2024,
  "spend": 320980,
  "retailYear": 2023,
  "retail": 9242355
 },
 {
  "prefecture": "新潟県",
  "centers": 25,
  "spendYear": 2024,
  "spend": 286682,
  "retailYear": 2023,
  "retail": 2499728
 },
 {
  "prefecture": "富山県",
  "centers": 14,
  "spendYear": 2024,
  "spend": 325844,
  "retailYear": 2023,
  "retail": 1232116
 },
 {
  "prefecture": "石川県",
  "centers": 21,
  "spendYear": 2024,
  "spend": 328374,
  "retailYear": 2023,
  "retail": 1350388
 },
 {
  "prefecture": "福井県",
  "centers": 14,
  "spendYear": 2024,
  "spend": 306940,
  "retailYear": 2023,
  "retail": 953508
 },
 {
  "prefecture": "山梨県",
  "centers": 13,
  "spendYear": 2024,
  "spend": 311415,
  "retailYear": 2023,
  "retail": 891913
 },
 {
  "prefecture": "長野県",
  "centers": 22,
  "spendYear": 2024,
  "spend": 312222,
  "retailYear": 2023,
  "retail": 2494983
 },
 {
  "prefecture": "岐阜県",
  "centers": 45,
  "spendYear": 2024,
  "spend": 301529,
  "retailYear": 2023,
  "retail": 2207446
 },
 {
  "prefecture": "静岡県",
  "centers": 33,
  "spendYear": 2024,
  "spend": 304323,
  "retailYear": 2023,
  "retail": 4266119
 },
 {
  "prefecture": "愛知県",
  "centers": 41,
  "spendYear": 2024,
  "spend": 302124,
  "retailYear": 2023,
  "retail": 8869576
 },
 {
  "prefecture": "三重県",
  "centers": 16,
  "spendYear": 2024,
  "spend": 279715,
  "retailYear": 2023,
  "retail": 1963139
 },
 {
  "prefecture": "滋賀県",
  "centers": 20,
  "spendYear": 2024,
  "spend": 307451,
  "retailYear": 2023,
  "retail": 1531209
 },
 {
  "prefecture": "京都府",
  "centers": 21,
  "spendYear": 2024,
  "spend": 281828,
  "retailYear": 2023,
  "retail": 3061910
 },
 {
  "prefecture": "大阪府",
  "centers": 38,
  "spendYear": 2024,
  "spend": 296211,
  "retailYear": 2023,
  "retail": 10911355
 },
 {
  "prefecture": "兵庫県",
  "centers": 44,
  "spendYear": 2024,
  "spend": 312874,
  "retailYear": 2023,
  "retail": 6048102
 },
 {
  "prefecture": "奈良県",
  "centers": 24,
  "spendYear": 2024,
  "spend": 290923,
  "retailYear": 2023,
  "retail": 1125988
 },
 {
  "prefecture": "和歌山県",
  "centers": 33,
  "spendYear": 2024,
  "spend": 259600,
  "retailYear": 2023,
  "retail": 963537
 },
 {
  "prefecture": "鳥取県",
  "centers": 18,
  "spendYear": 2024,
  "spend": 328076,
  "retailYear": 2023,
  "retail": 624895
 },
 {
  "prefecture": "島根県",
  "centers": 10,
  "spendYear": 2024,
  "spend": 290331,
  "retailYear": 2023,
  "retail": 688490
 },
 {
  "prefecture": "岡山県",
  "centers": 15,
  "spendYear": 2024,
  "spend": 282587,
  "retailYear": 2023,
  "retail": 2188331
 },
 {
  "prefecture": "広島県",
  "centers": 22,
  "spendYear": 2024,
  "spend": 298959,
  "retailYear": 2023,
  "retail": 3309394
 },
 {
  "prefecture": "山口県",
  "centers": 20,
  "spendYear": 2024,
  "spend": 282340,
  "retailYear": 2023,
  "retail": 1649428
 },
 {
  "prefecture": "徳島県",
  "centers": 13,
  "spendYear": 2024,
  "spend": 279266,
  "retailYear": 2023,
  "retail": 750461
 },
 {
  "prefecture": "香川県",
  "centers": 6,
  "spendYear": 2024,
  "spend": 286790,
  "retailYear": 2023,
  "retail": 1155402
 },
 {
  "prefecture": "愛媛県",
  "centers": 21,
  "spendYear": 2024,
  "spend": 257234,
  "retailYear": 2023,
  "retail": 1493139
 },
 {
  "prefecture": "高知県",
  "centers": 8,
  "spendYear": 2024,
  "spend": 284515,
  "retailYear": 2023,
  "retail": 746813
 },
 {
  "prefecture": "福岡県",
  "centers": 37,
  "spendYear": 2024,
  "spend": 266006,
  "retailYear": 2023,
  "retail": 6134704
 },
 {
  "prefecture": "佐賀県",
  "centers": 21,
  "spendYear": 2024,
  "spend": 267771,
  "retailYear": 2023,
  "retail": 811468
 },
 {
  "prefecture": "長崎県",
  "centers": 19,
  "spendYear": 2024,
  "spend": 272877,
  "retailYear": 2023,
  "retail": 1438601
 },
 {
  "prefecture": "熊本県",
  "centers": 27,
  "spendYear": 2024,
  "spend": 271157,
  "retailYear": 2023,
  "retail": 1904359
 },
 {
  "prefecture": "大分県",
  "centers": 19,
  "spendYear": 2024,
  "spend": 281325,
  "retailYear": 2023,
  "retail": 1246755
 },
 {
  "prefecture": "宮崎県",
  "centers": 11,
  "spendYear": 2024,
  "spend": 256574,
  "retailYear": 2023,
  "retail": 1190654
 },
 {
  "prefecture": "鹿児島県",
  "centers": 29,
  "spendYear": 2024,
  "spend": 268220,
  "retailYear": 2023,
  "retail": 1689638
 },
 {
  "prefecture": "沖縄県",
  "centers": 7,
  "spendYear": 2024,
  "spend": 250257,
  "retailYear": 2023,
  "retail": 1471046
 }
];
