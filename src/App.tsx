
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import "./App.css";

type TagId =
  | "free"
  | "wifi"
  | "outlet"
  | "talk"
  | "quiet"
  | "uniform";

type SpotCategory =
  | "図書館"
  | "公民館"
  | "商業施設"
  | "カフェ"
  | "公共施設";

interface Evaluation {
  entry: number;
  quiet: number;
  desk: number;
  crowd: number;
}

interface Spot {
  id: number;
  name: string;
  category: SpotCategory;
  area: string;
  price: string;
  rating: number;
  reviews: number;
  comment: string;
  description: string;
  tags: TagId[];
  evaluation: Evaluation;
  food: string;
  hours: string;
  access: string;
  review: string;
  image: string;
  imageAlt: string;
  address: string;
  recommendation: string;
  bestFor: string;
}

interface FilterOption {
  id: "all" | TagId;
  label: string;
}

const filters: FilterOption[] = [
  { id: "all", label: "すべて" },
  { id: "free", label: "💰 無料" },
  { id: "wifi", label: "📶 Wi-Fiあり" },
  { id: "outlet", label: "🔌 コンセントあり" },
  { id: "talk", label: "🗣️ 相談OK" },
  { id: "quiet", label: "🤫 ガチ集中" },
  { id: "uniform", label: "🎒 制服OK" },
];

const tagLabels: Record<TagId, string> = {
  free: "💰 無料",
  wifi: "📶 Wi-Fiあり",
  outlet: "🔌 コンセントあり",
  talk: "🗣️ 相談OK",
  quiet: "🤫 ガチ集中",
  uniform: "🎒 制服OK",
};

const spots: Spot[] = [
  {
    id: 1,
    name: "市立中央図書館",
    category: "図書館",
    area: "中央エリア",
    price: "無料",
    rating: 4.7,
    reviews: 28,
    comment: "静かさはかなり優秀。テスト前は早めに行かないと席が埋まる！",
    description:
      "定番の勉強スポット。落ち着いた学習環境で、学校の宿題からテスト勉強まで幅広く使いやすい場所。",
    tags: ["free", "quiet", "uniform"],
    evaluation: { entry: 5, quiet: 5, desk: 4, crowd: 3 },
    food: "水筒の持ち込みは施設ルールを確認。飲食は指定エリアのみ。",
    hours: "9:30〜19:00（曜日により異なる想定）",
    access: "中央エリア・主要バス停から徒歩約5分",
    review:
      "個人的には、問題集を何ページも進めたい日におすすめ。周りも勉強している人が多いので、自然と集中モードになれる。逆に友達と教え合うには少し気を使うかも。テスト前は席の確保が難しくなるので注意。",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
    imageAlt: "本棚が並ぶ図書館",
    address: "中央エリア・架空の施設データ",
    recommendation: "静かに集中したい日",
    bestFor: "英語・数学・暗記系",
  },
  {
    id: 2,
    name: "みんなの交流公民館",
    category: "公民館",
    area: "駅周辺",
    price: "無料",
    rating: 4.4,
    reviews: 16,
    comment: "図書館より気楽。友達と分からない問題を相談しやすい！",
    description:
      "地域の交流スペースを活用した学習スポット。空いている学習室があれば、友達との勉強にも向いている。",
    tags: ["free", "talk", "uniform"],
    evaluation: { entry: 5, quiet: 3, desk: 4, crowd: 4 },
    food: "水筒OKの想定。食事は指定スペースで。",
    hours: "9:00〜21:00（施設の休館日を除く想定）",
    access: "駅周辺・駅から徒歩約8分",
    review:
      "図書館ほど静かすぎないので、友達と問題を出し合うのにちょうどいい。自習室が開放されているかは日によって違うので、行く前に確認した方が安心。公共施設だから初めてでも入りやすい。",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    imageAlt: "明るい交流スペース",
    address: "駅周辺・架空の施設データ",
    recommendation: "友達と勉強する日",
    bestFor: "教え合い・グループ学習",
  },
  {
    id: 3,
    name: "駅前コミュニティラウンジ",
    category: "商業施設",
    area: "駅前エリア",
    price: "無料",
    rating: 4.2,
    reviews: 21,
    comment: "アクセスが最高。帰宅前に30分だけ勉強したいときに便利。",
    description:
      "駅近くにある共有ラウンジを想定。短時間の勉強や待ち時間の有効活用におすすめ。",
    tags: ["free", "wifi", "outlet", "uniform"],
    evaluation: { entry: 5, quiet: 3, desk: 4, crowd: 3 },
    food: "飲食ルールはスペースごとに確認。飲み物のみ可能な想定。",
    hours: "10:00〜20:00（施設営業時間内の想定）",
    access: "駅から徒歩約3分",
    review:
      "学校帰りにちょっと寄れるのが一番のメリット。長時間の勉強というより、宿題を少し進めたり、英単語を覚えたりする使い方がよさそう。人の出入りはあるので、静寂を求めるなら図書館がおすすめ。",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900",
    imageAlt: "開放的な共有ワークスペース",
    address: "駅前エリア・架空の施設データ",
    recommendation: "短時間のスキマ勉強",
    bestFor: "宿題・英単語・軽い作業",
  },
  {
    id: 4,
    name: "ショッピングモール学習スペース",
    category: "商業施設",
    area: "郊外エリア",
    price: "無料",
    rating: 3.9,
    reviews: 12,
    comment: "買い物ついでに便利。ただし休日は人が多くて集中しづらい。",
    description:
      "商業施設の共用スペースを想定。短時間の利用や買い物の合間に便利な場所。",
    tags: ["free", "wifi", "uniform", "talk"],
    evaluation: { entry: 5, quiet: 2, desk: 3, crowd: 2 },
    food: "飲食可能な場所は店舗・施設のルールに従う。",
    hours: "10:00〜21:00（施設営業時間内の想定）",
    access: "郊外エリア・主要バス停から徒歩約4分",
    review:
      "友達と待ち合わせしやすくて、気軽に立ち寄れるのは魅力。ただ、休日はかなり賑やか。ここだけで何時間も集中するというより、買い物の前後に少し勉強する場所として考えるとよさそう。",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
    imageAlt: "明るいショッピングモール",
    address: "郊外エリア・架空の施設データ",
    recommendation: "買い物前後の勉強",
    bestFor: "友達との軽い勉強",
  },
  {
    id: 5,
    name: "青少年活動センター",
    category: "公共施設",
    area: "住宅エリア",
    price: "無料",
    rating: 4.6,
    reviews: 19,
    comment: "意外と穴場。学習室が使える日はかなり快適！",
    description:
      "青少年向けの活動施設を想定。学習室や交流スペースなどを利用できる場合がある。",
    tags: ["free", "quiet", "talk", "uniform"],
    evaluation: { entry: 4, quiet: 4, desk: 4, crowd: 5 },
    food: "水筒は指定場所で利用可能な想定。軽食は施設ルールを確認。",
    hours: "9:00〜20:00（施設の休館日を除く想定）",
    access: "住宅エリア・バス停から徒歩約6分",
    review:
      "図書館より知名度が低い分、空いていることがあるのがいいところ。学習室の開放状況や利用対象、予約の必要性は事前確認が必要。初めて行くなら受付で勉強できる場所を聞いてみよう。",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
    imageAlt: "明るいコミュニティスペース",
    address: "住宅エリア・架空の施設データ",
    recommendation: "穴場を探したい日",
    bestFor: "テスト勉強・自習",
  },
  {
    id: 6,
    name: "まちかどブックカフェ",
    category: "カフェ",
    area: "商店街エリア",
    price: "有料・注文制",
    rating: 4.5,
    reviews: 14,
    comment: "雰囲気が最高。ドリンクを飲みながら自分のペースで勉強。",
    description:
      "本とコーヒーを楽しめる小さなカフェを想定。静かな雰囲気で読書や軽い学習を楽しめる。",
    tags: ["wifi", "outlet", "quiet"],
    evaluation: { entry: 3, quiet: 4, desk: 4, crowd: 3 },
    food: "飲食可能。店舗での注文が必要。長時間利用は店舗ルールを確認。",
    hours: "11:00〜19:00（定休日ありの想定）",
    access: "商店街エリア・バス停から徒歩約2分",
    review:
      "雰囲気がよくて、読書やレポート作成にはぴったり。ただしカフェなので無料ではないし、勉強専用の施設でもない。中学生だけでの利用や長時間の勉強が可能か、事前に確認してから行こう。",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
    imageAlt: "落ち着いた雰囲気のカフェ",
    address: "商店街エリア・架空の施設データ",
    recommendation: "気分を変えたい日",
    bestFor: "読書・英語・レポート",
  },
];

const guideItems = [
  {
    id: "items",
    title: "🎒 自習室に持っていくもの",
    subtitle: "忘れ物を防ぐチェックリスト",
    content: [
      "筆記用具・シャープペンシル・消しゴム",
      "学校のワーク・教科書・ノート",
      "飲み物（水筒など。施設のルールを確認）",
      "必要ならイヤホン・耳栓（使用可能な場所のみ）",
      "スマートフォン・充電器（必要な場合）",
      "帰宅時間や交通手段の確認",
    ],
  },
  {
    id: "manners",
    title: "🤝 自習室での基本マナー",
    subtitle: "みんなが気持ちよく使えるように",
    content: [
      "入館前に利用ルールや受付方法を確認する",
      "会話や音が出る作業は指定された場所で行う",
      "机や椅子を使った後はきれいに戻す",
      "席を長時間荷物だけで占有しない",
      "写真撮影や他の利用者の映り込みに注意する",
      "帰るときは忘れ物とゴミを確認する",
    ],
  },
  {
    id: "first",
    title: "🌱 初めての自習室、どうすればいい？",
    subtitle: "入る前の不安をなくそう",
    content: [
      "まずは受付で「自習できる場所はありますか？」と聞いてみよう",
      "利用対象や料金、開放時間を事前に調べておこう",
      "最初は30分〜1時間くらいの利用でも十分",
      "混雑していたら無理せず別の場所へ移動しよう",
      "帰宅時間を決めて、保護者にも行き先を伝えておこう",
    ],
  },
];

function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <span className="stars" aria-label={`5点中${rating}点`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < Math.round(rating) ? "star-filled" : "star-empty"}>
          ★
        </span>
      ))}
      <strong>{rating.toFixed(1)}</strong>
    </span>
  );
}

function RatingMeter({
  label,
  value,
  description,
}: {
  label: string;
  value: number;
  description: string;
}): ReactNode {
  return (
    <div className="rating-meter">
      <div className="meter-heading">
        <strong>{label}</strong>
        <span>{value}/5</span>
      </div>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${value * 20}%` }} />
      </div>
      <p>{description}</p>
    </div>
  );
}

function App() {
  const [keyword, setKeyword] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | TagId>("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [sortBy, setSortBy] = useState<"recommended" | "rating" | "price">("recommended");
  const [guideOpen, setGuideOpen] = useState<string | null>("items");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredSpots = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    const result = spots.filter((spot) => {
      const matchesKeyword =
        !normalizedKeyword ||
        [
          spot.name,
          spot.area,
          spot.category,
          spot.comment,
          spot.description,
          spot.bestFor,
          spot.address,
        ].some((value) => value.toLowerCase().includes(normalizedKeyword));

      const matchesFilter =
        activeFilter === "all" || spot.tags.includes(activeFilter);

      const matchesFavorite =
        !showFavoritesOnly || favorites.includes(spot.id);

      return matchesKeyword && matchesFilter && matchesFavorite;
    });

    if (sortBy === "rating") {
      return [...result].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "price") {
      return [...result].sort((a, b) => {
        if (a.price === "無料" && b.price !== "無料") return -1;
        if (a.price !== "無料" && b.price === "無料") return 1;
        return a.price.localeCompare(b.price, "ja");
      });
    }

    return result;
  }, [keyword, activeFilter, favorites, showFavoritesOnly, sortBy]);

  function toggleFavorite(id: number): void {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }

  function resetFilters(): void {
    setKeyword("");
    setActiveFilter("all");
    setShowFavoritesOnly(false);
    setSortBy("recommended");
  }

  const activeFilterLabel =
    filters.find((filter) => filter.id === activeFilter)?.label ?? "すべて";

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="放課後スタディマップ ホーム">
            <span className="brand-icon">📘</span>
            <span className="brand-text">
              <strong>放課後スタディマップ</strong>
              <small>AFTER SCHOOL STUDY MAP</small>
            </span>
          </a>

          <nav className="header-nav">
            <a href="#spots">スポットを探す</a>
            <a href="#guide">はじめてガイド</a>
            <a href="#about">このサイトについて</a>
          </nav>

          <button
            className={`header-favorite ${showFavoritesOnly ? "active" : ""}`}
            onClick={() => {
              setShowFavoritesOnly((current) => !current);
              document.getElementById("spots")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>♡</span> 行きたいリスト
            {favorites.length > 0 && <b>{favorites.length}</b>}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-badge">
                <span /> STUDY SPOTS FOR STUDENTS
              </div>
              <h1>
                放課後、どこで
                <br />
                <span>勉強する？</span>
              </h1>
              <p className="hero-description">
                図書館、公民館、カフェ。
                <br />
                中学生目線のリアルな情報で、
                <br />
                自分にぴったりの勉強場所を見つけよう。
              </p>
              <a href="#spots" className="hero-button">
                勉強スポットを探す <span>↓</span>
              </a>
              <div className="hero-footnote">
                <span>✦</span> 使いやすさも、入りやすさも、中学生目線で。
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-image-main">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000"
                  alt=""
                />
              </div>
              <div className="hero-floating-note">
                <span>📍</span>
                <div>
                  <strong>YOUR NEXT STUDY SPOT</strong>
                  <small>今日の勉強場所を見つけよう</small>
                </div>
              </div>
              <div className="hero-sticker">AFTER<br />SCHOOL<br /><b>✳</b></div>
              <div className="hero-circle" />
            </div>
          </div>
          <div className="hero-bottom">
            <span>01 / FIND YOUR PLACE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="trust-strip">
          <div><span>⌕</span><strong>探しやすい</strong><small>エリアや条件から検索</small></div>
          <div><span>★</span><strong>中学生目線</strong><small>気になるポイントを評価</small></div>
          <div><span>♡</span><strong>お気に入り</strong><small>行きたい場所を保存</small></div>
          <div><span>✓</span><strong>安心して利用</strong><small>事前確認のポイントも紹介</small></div>
        </section>

        <section className="spots-section section-container" id="spots">
          <div className="section-topline">
            <span>EXPLORE STUDY SPOTS</span>
            <span>01 — FIND YOUR PLACE</span>
          </div>

          <div className="section-intro">
            <div>
              <span className="section-kicker">STUDY SPOT DIRECTORY</span>
              <h2>勉強できる場所を、<br className="mobile-break" />探してみよう。</h2>
              <p>「静かに集中したい」「友達と勉強したい」など、今日の気分に合わせて。</p>
            </div>
            <div className="result-count">
              <strong>{filteredSpots.length.toString().padStart(2, "0")}</strong>
              <span>SPOTS FOUND</span>
            </div>
          </div>

          <div className="search-panel">
            <div className="search-input-wrap">
              <span className="search-icon">⌕</span>
              <input
                type="search"
                placeholder="スポット名・エリア・特徴で検索..."
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                aria-label="スポットを検索"
              />
              {keyword && (
                <button className="clear-search" onClick={() => setKeyword("")} aria-label="検索をクリア">
                  ×
                </button>
              )}
            </div>
            <div className="filter-header">
              <span>条件で絞り込む</span>
              <button onClick={resetFilters}>リセット ↺</button>
            </div>
            <div className="filter-list">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-chip ${activeFilter === filter.id ? "selected" : ""}`}
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={activeFilter === filter.id}
                >
                  {filter.label}
                  {activeFilter === filter.id && <span className="chip-check">✓</span>}
                </button>
              ))}
            </div>
            <div className="search-footer">
              <button
                className={`favorite-filter ${showFavoritesOnly ? "selected" : ""}`}
                onClick={() => setShowFavoritesOnly((current) => !current)}
              >
                {showFavoritesOnly ? "♥" : "♡"} お気に入りのみ表示
              </button>
              <span>現在の条件：{activeFilterLabel}</span>
            </div>
          </div>

          <div className="list-toolbar">
            <div>
              <strong>{showFavoritesOnly ? "行きたいリスト" : "おすすめスポット"}</strong>
              <span>{filteredSpots.length}件のスポット</span>
            </div>
            <label className="sort-control">
              <span>並び替え</span>
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as "recommended" | "rating" | "price")
                }
              >
                <option value="recommended">おすすめ順</option>
                <option value="rating">評価が高い順</option>
                <option value="price">料金が安い順</option>
              </select>
            </label>
          </div>

          {filteredSpots.length > 0 ? (
            <div className="spot-grid">
              {filteredSpots.map((spot, index) => {
                const isFavorite = favorites.includes(spot.id);

                return (
                  <article
                    className="spot-card"
                    key={spot.id}
                    onClick={() => setSelectedSpot(spot)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedSpot(spot);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${spot.name}の詳細を見る`}
                  >
                    <div className="spot-image-wrap">
                      <img src={spot.image} alt={spot.imageAlt} loading="lazy" />
                      <span className="spot-number">0{index + 1}</span>
                      <span className="category-label">{spot.category}</span>
                      <button
                        className={`favorite-button ${isFavorite ? "favorited" : ""}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFavorite(spot.id);
                        }}
                        aria-label={isFavorite ? "お気に入りを解除" : "お気に入りに追加"}
                      >
                        {isFavorite ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="spot-card-body">
                      <div className="spot-area">📍 {spot.area}</div>
                      <h3>{spot.name}</h3>
                      <div className="spot-card-meta">
                        <StarRating rating={spot.rating} />
                        <span className="review-count">({spot.reviews})</span>
                        <span className="meta-divider" />
                        <strong className={spot.price === "無料" ? "price-free" : "price-paid"}>
                          {spot.price}
                        </strong>
                      </div>
                      <div className="student-comment">
                        <span className="comment-icon">“</span>
                        <p>{spot.comment}</p>
                      </div>
                      <div className="spot-tags">
                        {spot.tags.slice(0, 3).map((tag) => (
                          <span className="mini-tag" key={tag}>{tagLabels[tag]}</span>
                        ))}
                        {spot.tags.length > 3 && (
                          <span className="more-tags">+{spot.tags.length - 3}</span>
                        )}
                      </div>
                      <div className="card-bottom">
                        <span>詳しく見る</span>
                        <span className="card-arrow">↗</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="no-results">
              <span>🔎</span>
              <h3>条件に合うスポットが見つかりません。</h3>
              <p>検索ワードや絞り込み条件を変えてみてください。</p>
              <button onClick={resetFilters}>条件をリセットする</button>
            </div>
          )}
          <p className="demo-notice">
            ※ 掲載されている施設・口コミ・評価・営業時間・料金はUI確認用の架空データです。
            実際の施設情報ではありません。
          </p>
        </section>

        <section className="feature-section">
          <div className="feature-inner">
            <div className="feature-copy">
              <span className="section-kicker">NOT JUST A STAR RATING</span>
              <h2>
                知りたいのは、
                <br />
                星の数だけじゃない。
              </h2>
              <p>
                大人向けの口コミでは分からない、
                <br />
                中学生だからこそ気になるポイント。
                <br />
                そんな情報を大切にしています。
              </p>
            </div>
            <div className="feature-grid">
              <div className="feature-item">
                <span>🚪</span><strong>入りやすさ</strong><small>制服でも気まずくない？</small>
              </div>
              <div className="feature-item">
                <span>🤫</span><strong>集中度</strong><small>本当に静かに勉強できる？</small>
              </div>
              <div className="feature-item">
                <span>🪑</span><strong>机・椅子</strong><small>長時間座っても大丈夫？</small>
              </div>
              <div className="feature-item">
                <span>👥</span><strong>混雑具合</strong><small>テスト期間でも座れる？</small>
              </div>
            </div>
          </div>
        </section>

        <section className="guide-section section-container" id="guide">
          <div className="section-topline">
            <span>FIRST TIME GUIDE</span>
            <span>02 — GET READY</span>
          </div>
          <div className="guide-heading">
            <div>
              <span className="section-kicker">STUDY ETIQUETTE</span>
              <h2>初めての自習室も、<br />これで安心。</h2>
              <p>行く前に知っておきたい、ちょっとしたポイント。</p>
            </div>
            <div className="guide-illustration">📚</div>
          </div>

          <div className="guide-accordion">
            {guideItems.map((item, index) => {
              const isOpen = guideOpen === item.id;

              return (
                <div className={`guide-item ${isOpen ? "open" : ""}`} key={item.id}>
                  <button
                    className="guide-trigger"
                    onClick={() => setGuideOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="guide-index">0{index + 1}</span>
                    <span className="guide-title-group">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                    <span className="guide-toggle">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="guide-content">
                      {item.content.map((line, lineIndex) => (
                        <div className="guide-check" key={line}>
                          <span>{String(lineIndex + 1).padStart(2, "0")}</span>
                          <p>{line}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="guide-reminder">
            <span>💡</span>
            <p>
              <strong>ちょっとしたお願い。</strong>
              <br />
              施設によって利用条件やルールは違います。出かける前に公式サイトや受付で確認しておこう！
            </p>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner">
            <span className="section-kicker">ABOUT THIS PROJECT</span>
            <h2>勉強する場所に、<br />もっと選択肢を。</h2>
            <p>
              家や学校以外にも、勉強できる場所はたくさんある。
              このサイトは、中学生が自分に合った学習場所を見つけるための
              ガイドを目指しています。
            </p>
            <span className="about-signature">MADE FOR AFTER SCHOOL ✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">📘 放課後スタディマップ</a>
        <span>Find your place. Make your time.</span>
        <span>© 2026 AFTER SCHOOL STUDY MAP</span>
      </footer>

      {selectedSpot && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedSpot(null)}
          role="presentation"
        >
          <section
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedSpot(null)}
              aria-label="閉じる"
            >
              ×
            </button>

            <div className="detail-hero">
              <img src={selectedSpot.image} alt={selectedSpot.imageAlt} />
              <span className="detail-category">{selectedSpot.category}</span>
            </div>

            <div className="detail-body">
              <div className="detail-area">📍 {selectedSpot.area}</div>
              <h2 id="detail-title">{selectedSpot.name}</h2>
              <p className="detail-description">{selectedSpot.description}</p>

              <div className="detail-summary">
                <div>
                  <span>総合評価</span>
                  <StarRating rating={selectedSpot.rating} />
                </div>
                <div>
                  <span>料金目安</span>
                  <strong className={selectedSpot.price === "無料" ? "price-free" : "price-paid"}>
                    {selectedSpot.price}
                  </strong>
                </div>
              </div>

              <div className="detail-section">
                <div className="detail-section-heading">
                  <span>01</span>
                  <h3>中学生目線の独自評価</h3>
                </div>
                <p className="detail-section-caption">実際に使うときに気になる4つのポイント。</p>
                <div className="rating-grid">
                  <RatingMeter
                    label="🚪 入りやすさ"
                    value={selectedSpot.evaluation.entry}
                    description="制服でも気まずくないか"
                  />
                  <RatingMeter
                    label="🤫 静かさ・集中度"
                    value={selectedSpot.evaluation.quiet}
                    description="勉強に集中できるか"
                  />
                  <RatingMeter
                    label="🪑 机・椅子の快適さ"
                    value={selectedSpot.evaluation.desk}
                    description="学習しやすい環境か"
                  />
                  <RatingMeter
                    label="👥 混雑しにくさ"
                    value={selectedSpot.evaluation.crowd}
                    description="席を確保しやすいか"
                  />
                </div>
              </div>

              <div className="detail-section">
                <div className="detail-section-heading">
                  <span>02</span>
                  <h3>利用情報</h3>
                </div>
                <div className="info-list">
                  <div><span>🕒 利用時間</span><strong>{selectedSpot.hours}</strong></div>
                  <div><span>🥤 飲食ルール</span><strong>{selectedSpot.food}</strong></div>
                  <div><span>🚲 アクセス目安</span><strong>{selectedSpot.access}</strong></div>
                  <div><span>📍 エリア</span><strong>{selectedSpot.address}</strong></div>
                </div>
              </div>

              <div className="detail-section">
                <div className="detail-section-heading">
                  <span>03</span>
                  <h3>リアルな利用レビュー</h3>
                </div>
                <div className="review-box">
                  <div className="review-user">
                    <div className="review-avatar">中</div>
                    <div><strong>中学生目線のレビュー</strong><small>デモレビュー</small></div>
                    <span>✦</span>
                  </div>
                  <p>{selectedSpot.review}</p>
                </div>
              </div>

              <div className="detail-recommendation">
                <span>✳ RECOMMENDED FOR</span>
                <strong>{selectedSpot.recommendation}</strong>
                <small>おすすめの勉強：{selectedSpot.bestFor}</small>
              </div>

              <div className="detail-tags">
                {selectedSpot.tags.map((tag) => (
                  <span className="mini-tag" key={tag}>{tagLabels[tag]}</span>
                ))}
              </div>

              <button
                className={`detail-favorite-button ${favorites.includes(selectedSpot.id) ? "saved" : ""}`}
                onClick={() => toggleFavorite(selectedSpot.id)}
              >
                {favorites.includes(selectedSpot.id) ? "♥  行きたいリストに保存済み" : "♡  行きたいリストに追加"}
              </button>
              <p className="detail-disclaimer">
                ※ この施設情報・評価・レビューはすべてデモ用の架空データです。
                実際の施設へ行く際は、公式情報で営業時間・利用条件・料金を確認してください。
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
