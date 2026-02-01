import { HiOutlineNewspaper, HiOutlineViewGrid } from "react-icons/hi";
import style from "./Bolg.module.css";
import { IoSearchSharp } from "react-icons/io5";
import data from "../../data/data.js";
import { useState } from "react";
import { FaBars } from "react-icons/fa6";
import ArticleGridCard from "./ArticleGridCard/ArticleGridCard.jsx";
import ArticleListCard from "./ArticleListCard/ArticleListCard.jsx";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { HiMiniXMark } from "react-icons/hi2";
import { useSearchParams } from "react-router";
import { TbMoodSad } from "react-icons/tb";
import { LuRefreshCcw } from "react-icons/lu";

export default function Blog() {
  const [searchParams] = useSearchParams();
  const categoryUrl = searchParams.get("category") || "all";

  const articles = data.posts;

  const [view, setView] = useState("grid");
  const [activeCategory, setActiveCategory] = useState(categoryUrl);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 6;

  let filteredArticles = articles.filter((article) => {
    const matchCategory =
      activeCategory === "all" || article.category === activeCategory;

    const search = searchTerm.trim().toLowerCase();

    const matchSearch =
      article.title.toLowerCase().includes(search) ||
      article.excerpt.toLowerCase().includes(search);

    return matchCategory && matchSearch;
  });

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const displayedArticles = filteredArticles.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  function changeCategory(category) {
    setActiveCategory(category);
    setCurrentPage(1);
  }
  return (
    <>
      <div className={`min-vh-100 ${style.blogCom}`}>
        <div className={`${style.header} position-relative overflow-hidden`}>
          <div
            className={`position-absolute top-0 bottom-0 start-0 end-0 ${style.pgPade}`}
          ></div>
          <div
            className={`position-absolute top-0 bottom-0 start-0 end-0 ${style.layer}`}
          ></div>
          <div className="position-absolute top-0 bottom-0 start-0 end-0">
            <div
              className={`${style.effectTL} position-absolute top-0 rounded-circle`}
            ></div>
            <div
              className={`${style.effectBR} position-absolute bottom-0 rounded-circle`}
            ></div>
          </div>
          <div
            className={`container position-relative px-3 px-sm-4 text-center ${style.p32}`}
          >
            <div className="sectionLabel d-inline-flex align-items-center gap-2 mb-4 px-3 py-2 text-sm fw-medium rounded-pill">
              <HiOutlineNewspaper />
              مدونتنا
            </div>
            <h1 className="fw-bold text-white mb-4">
              استكشف <span className="text-gradiant">مقالاتنا</span>
            </h1>
            <p className={`mx-auto ${style.subTitle} mb-0`}>
              اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>
          </div>
        </div>
        <div className={`position-sticky ${style.sticky}`}>
          <div
            className={`container position-relative px-3 px-sm-4 py-3 ${style.p32}`}
          >
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
              <div className={`position-relative w-100 ${style.w32}`}>
                <input
                  type="text"
                  placeholder="ابحث في المقالات..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`${style.searchInput} w-100 text-white`}
                />
                <IoSearchSharp
                  className={`${style.searchIcon} position-absolute top-50`}
                />
              </div>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <button
                  onClick={() => changeCategory("all")}
                  className={`${style.categoryBtn} ${activeCategory === "all" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  جميع المقالات
                </button>
                <button
                  onClick={() => changeCategory("إضاءة")}
                  className={`${style.categoryBtn} ${activeCategory === "إضاءة" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  إضاءة
                </button>
                <button
                  onClick={() => changeCategory("بورتريه")}
                  className={`${style.categoryBtn} ${activeCategory === "بورتريه" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  بورتريه
                </button>
                <button
                  onClick={() => changeCategory("مناظر طبيعية")}
                  className={`${style.categoryBtn} ${activeCategory === "مناظر طبيعية" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  مناظر طبيعية
                </button>
                <button
                  onClick={() => changeCategory("تقنيات")}
                  className={`${style.categoryBtn} ${activeCategory === "تقنيات" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  تقنيات
                </button>
                <button
                  onClick={() => changeCategory("معدات")}
                  className={`${style.categoryBtn} ${activeCategory === "معدات" ? style.active : style.notActive} px-3 py-2 text-sm fw-medium`}
                >
                  معدات
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className={`container px-3 p-sm-4 ${style.p32} py-5`}>
          <div
            className={`${style.mb32} d-flex justify-content-between align-items-center`}
          >
            <p className={`${style.texta1}`}>
              عرض{" "}
              <span className="fw-bold text-white">
                {filteredArticles.length}
              </span>{" "}
              مقالات{" "}
              {activeCategory !== "all" ? (
                <>
                  في <span className={style.colorActive}>{activeCategory}</span>
                </>
              ) : (
                ""
              )}
            </p>
            <div className="d-flex align-items-center gap-2">
              <div
                className={`d-flex align-items-center ${style.gridListBtns} p-1`}
              >
                <button
                  onClick={() => setView("grid")}
                  className={
                    view === "grid"
                      ? `p-2 rounded-3 text-white ${style.viewBtnActive}`
                      : `p-2 rounded-3 ${style.viewBtnNotActive}`
                  }
                  title="عرض شبكي"
                >
                  <HiOutlineViewGrid fontSize={20} />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={
                    view === "list"
                      ? `p-2 rounded-3 text-white ${style.viewBtnActive}`
                      : `p-2 rounded-3 ${style.viewBtnNotActive}`
                  }
                  title="عرض قائمة"
                >
                  <FaBars fontSize={16} />
                </button>
              </div>
              {activeCategory !== "all" ? (
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchTerm('')
                    setCurrentPage(1)
                  }}
                  className={`${style.categoryClear} text-sm d-flex align-items-center gap-1`}
                >
                  {" "}
                  <HiMiniXMark fontSize={16} /> مسح الفلاتر
                </button>
              ) : (
                ""
              )}
            </div>
          </div>
          {view === "grid" ? (
            <div
              className={`row mx-0 row-cols-1 row-cols-md-2 row-cols-lg-3 ${style.gridGap}`}
            >
              {displayedArticles.map((article) => (
                <ArticleGridCard
                  key={article.id}
                  category={article.category}
                  image={article.image}
                  readTime={article.readTime}
                  date={article.date}
                  title={article.title}
                  excerpt={article.excerpt}
                  authorImg={article.author.avatar}
                  authorName={article.author.name}
                  authorRole={article.author.role}
                  slug={article.slug}
                />
              ))}
            </div>
          ) : (
            <div className="d-flex flex-column gap-4">
              {displayedArticles.map((article) => (
                <ArticleListCard
                  key={article.id}
                  category={article.category}
                  image={article.image}
                  readTime={article.readTime}
                  date={article.date}
                  title={article.title}
                  excerpt={article.excerpt}
                  authorImg={article.author.avatar}
                  authorName={article.author.name}
                  authorRole={article.author.role}
                  slug={article.slug}
                />
              ))}
            </div>
          )}

          {filteredArticles.length === 0? (<>
          <div className={`text-center ${style.py80}`}>
            <div className={`${style.sadEmoji} rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4`}>
              <TbMoodSad fontSize={48} color="#737373" />
            </div>
            <h3 className={`${style.noFoundArticle} fw-bold text-white`}>لا توجد مقالات</h3>
            <p className={`${style.texta1} mb-4`}>حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
            <button onClick={() => {
              setActiveCategory('all');
              setSearchTerm('');
              setCurrentPage(1)
            }} className="startReadingBtn d-inline-flex text-white align-items-center gap-2 fw-semibold justify-content-center py-3 rounded-pill border-0">
              <LuRefreshCcw fontSize={20} /> إعادة تعيين الفلاتر
            </button>
          </div>
          </>): ''}

          {totalPages > 1 ? (
            <>
              <div className="d-flex align-items-center justify-content-center mt-5 gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className={currentPage === 1 ? style.disabled : style.abled}
                >
                  <MdKeyboardArrowRight fontSize={20} />
                </button>
                <div className="d-flex align-items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`${style.paginationBtn} ${currentPage === i + 1 ? style.active : style.notActive}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className={
                    currentPage === totalPages ? style.disabled : style.abled
                  }
                >
                  <MdKeyboardArrowLeft fontSize={20} />
                </button>
              </div>
              <p className={`${style.pageCount} text-center mt-3 text-sm`}>
                صفحة {currentPage} من {totalPages}
              </p>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}
