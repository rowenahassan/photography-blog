import { Link, useParams } from "react-router";
import data from "../../data/data.js";
import style from "./BlogDetails.module.css";
import { AiFillHome } from "react-icons/ai";
import {
  MdKeyboardArrowLeft,
  MdOutlineCalendarToday,
} from "react-icons/md";
import {
  FaArrowLeftLong,
  FaCamera,
  FaEnvelope,
  FaLinkedinIn,
  FaList,
  FaRegClock,
  FaShareNodes,
  FaTags,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import ReactMarkDown from "react-markdown";
import { HiLink } from "react-icons/hi";
import { ImClock } from "react-icons/im";
import { FaImages } from "react-icons/fa";

export default function BlogDetails() {
  const { slug } = useParams();

  const article = data.posts.find((article) => article.slug === slug);

  const headings = article.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line, index) => ({
      id: `section-${index}`,
      title: line.replace("## ", ""),
      number: index + 1,
    }));

  const similarArticles = data.posts
    .filter(
      (post) => post.category === article.category && post.id !== article.id,
    )
    .slice(0, 3);

  const formatArabicDate = (date) => {
    const [year, month, day] = date.split("-");
    const newDate = new Date(year, month - 1, day);

    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(newDate);
  };
  const formatDate = (date) => {
    const [year, month, day] = date.split("-");
    const newDate = new Date(year, month - 1, day);

    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
    }).format(newDate);
  };

  return (
    <>
      <article className={`${style.detailsPage} min-vh-100`}>
        <div className={`${style.header} position-relative overflow-hidden`}>
          <img
            src={article.image}
            alt={article.title}
            className=" position-absolute top-0 bottom-0 start-0 end-0 w-100 h-100 object-fit-cover"
          />
          <div
            className={`${style.imgEffect} position-absolute top-0 bottom-0 start-0 end-0`}
          ></div>
          <div
            className={`${style.imgEffect2} position-absolute top-0 bottom-0 start-0 end-0`}
          ></div>
          <div className={`${style.headerTop} position-absolute`}>
            <nav
              className={`${style.navBg} d-inline-flex align-items-center gap-2 py-2 px-3 rounded-pill text-sm`}
            >
              <Link className={`${style.Link} text-decoration-none`} to={"/"}>
                <AiFillHome fontSize={20} />
              </Link>
              <MdKeyboardArrowLeft color="#ffffff4d" fontSize={20} />
              <Link
                className={`${style.Link} text-decoration-none`}
                to={"/blog"}
              >
                المدونة
              </Link>
              <MdKeyboardArrowLeft color="#ffffff4d" fontSize={20} />
              <span className={`${style.category} fw-medium overflow-hidden`}>
                {article.category}
              </span>
            </nav>
          </div>
          <div
            className={`${style.p32} position-absolute bottom-0 start-0 end-0 p-md-5`}
          >
            <div className={`${style.headerInfo} mx-auto`}>
              <div className="d-flex flex-wrap align-items-center gap-12 mb-4">
                <Link
                  className={`${style.categoryLink} px-3 py-2 text-white text-sm fw-bold rounded-pill text-decoration-none`}
                  to={`/blog?category=${article.category}`}
                >
                  {article.category}
                </Link>
                <div
                  className={`${style.colorW} d-flex align-items-center gap-3 text-sm`}
                >
                  <span className="d-flex align-items-center gap-2">
                    <MdOutlineCalendarToday /> {formatArabicDate(article.date)}
                  </span>
                  <span className="d-flex align-items-center gap-2">
                    <FaRegClock /> {article.readTime}
                  </span>
                </div>
              </div>
              <h1 className={`${style.title} fw-bold text-white mb-4`}>
                {article.title}
              </h1>
              <div
                className={`${style.authorInfo} d-flex align-items-center gap-3 p-3 rounded-4`}
              >
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className={`${style.authorImg} rounded-circle object-fit-cover`}
                />
                <div>
                  <p className="fw-bold text-white mb-0">
                    {article.author.name}
                  </p>
                  <p className={`${style.authorRole} text-sm mb-0`}>
                    {article.author.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`container px-3 px-sm-4 ${style.container} py-5`}>
          <div className="row gap-5 mx-0">
            <div className="order-2 order-lg-1 col px-0">
              <div className={`${style.note} p-4 rounded-4`}>
                <p className={`${style.noteText} fst-italic mb-0`}>
                  "{article.excerpt}"
                </p>
              </div>
              <div>
                <ReactMarkDown
                  components={{
                    p: ({ children }) => (
                      <p className={`${style.paragraph} mb-4`}>{children}</p>
                    ),
                    h2: ({ children }) => {
                      const index = headings.findIndex(
                        (h) => h.title === String(children),
                      );
                      return (
                        <h2
                          key={index}
                          id={`section-${index}`}
                          className={`${style.sectionTitle} fw-bold text-white mb-4 d-flex align-items-center gap-3`}
                        >
                          <span
                            className={`${style.cameraIcon} d-flex align-items-center justify-content-center`}
                          >
                            <FaCamera color="#ff6900" />
                          </span>
                          {children}
                        </h2>
                      );
                    },
                  }}
                >
                  {article.content}
                </ReactMarkDown>
              </div>
              <div className={`${style.tags} p-4 rounded-4`}>
                <div className="d-flex align-items-center gap-12 mb-3">
                  <div
                    className={`${style.iconTag} d-flex align-items-center justify-content-center`}
                  >
                    <FaTags color="#ff6900" />
                  </div>
                  <h3 className="fw-bold text-white fs-6 mb-0">الوسوم</h3>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {article.tags.map((tag) => {
                    return (
                      <span
                        className={`${style.tagName} px-3 py-2 text-sm rounded-pill`}
                      >
                        #{tag}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className={`${style.tags} mt-4 p-4 rounded-4`}>
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div className="d-flex align-items-center gap-12">
                    <div
                      className={`${style.iconTag}  d-flex align-items-center justify-content-center`}
                    >
                      <FaShareNodes color="#ff6900" />
                    </div>
                    <h3 className="fw-bold text-white fs-6">شارك المقال</h3>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className={`${style.shareIcon} d-flex align-items-center justify-content-center ${style.twitterIcon}`}
                    >
                      <FaXTwitter />
                    </button>
                    <button
                      className={`${style.shareIcon} d-flex align-items-center justify-content-center ${style.linkedinIcon}`}
                    >
                      <FaLinkedinIn />
                    </button>
                    <button
                      className={`${style.shareIcon} d-flex align-items-center justify-content-center ${style.whatsappIcon}`}
                    >
                      <FaWhatsapp fontSize={18} />
                    </button>
                    <button
                      className={`${style.shareIcon} d-flex align-items-center justify-content-center ${style.linkIcon}`}
                    >
                      <HiLink fontSize={20} />
                    </button>
                  </div>
                </div>
              </div>
              <div className={`${style.authorAbout} mt-4 rounded-4`}>
                <div className="d-flex flex-column align-items-center gap-4 flex-sm-row align-items-sm-start">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="rounded-4 object-fit-cover"
                  />
                  <div className="text-center text-sm-end">
                    <span className="fw-semibold">كاتب المقال</span>
                    <h3
                      className={`${style.authorName} fw-bold text-white mt-1 mb-0`}
                    >
                      {article.author.name}
                    </h3>
                    <p className={`${style.authorRoleAbout} text-sm`}>
                      {article.author.role}
                    </p>
                    <p className={`${style.about} text-sm mb-0`}>
                      مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير
                      الفوتوغرافي.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <aside className={`order-1 order-lg-2 px-0 ${style.aside}`}>
              <div className={`${style.sidebar}`}>
                <div className={`${style.articleContent} p-4 rounded-4 mb-4`}>
                  <div
                    className={`${style.mb20} d-flex align-items-center gap-12`}
                  >
                    <div
                      className={`${style.cameraIcon} d-flex align-items-center justify-content-center`}
                    >
                      <FaList color="#ff6900" />
                    </div>
                    <h3 className="fw-bold text-white fs-6 mb-0">
                      محتويات المقال
                    </h3>
                  </div>
                  <nav>
                    {headings.map((item) => {
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`${style.sectionAnchor} d-flex align-items-center gap-12 text-decoration-none mb-2`}
                        >
                          <span
                            className={`${style.number} d-flex align-items-center justify-content-center rounded-3 fw-bold`}
                          >
                            {item.number}
                          </span>
                          <span className="text-sm">{item.title}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
                <div className={`${style.articleContent} p-4 rounded-4 mb-4`}>
                  <div className="row row-cols-2 gap-3">
                    <div className={`col ${style.date} text-center p-3`}>
                      <ImClock
                        color="#ff6900"
                        className=" mb-2"
                        fontSize={20}
                      />
                      <p className="text-white fw-bold mb-0">
                        {article.readTime}
                      </p>
                      <p className={`${style.time} mb-0`}>وقت القراءة</p>
                    </div>
                    <div className={`col ${style.date} text-center p-3`}>
                      <MdOutlineCalendarToday
                        color="#ff6900"
                        className=" mb-2"
                        fontSize={20}
                      />
                      <p className="text-white fw-bold mb-0">
                        {formatDate(article.date)}
                      </p>
                      <p className={`${style.time} mb-0`}>تاريخ النشر</p>
                    </div>
                  </div>
                </div>
                <div className={`${style.seeMore} p-4 rounded-4`}>
                  <div className="text-center">
                    <div
                      className={`${style.emailIcon} rounded-4 d-flex align-items-center justify-content-center mx-auto mb-3`}
                    >
                      <FaEnvelope color="#ff6900" fontSize={20} />
                    </div>
                    <h3 className="fw-bold text-white mb-2 fs-6">
                      لا تفوّت جديدنا
                    </h3>
                    <p className={`${style.about} text-sm mb-3`}>
                      اشترك للحصول على أحدث المقالات
                    </p>
                    <Link
                      className={`${style.more} d-block w-100 text-white fw-semibold text-center text-decoration-none`}
                      to={"/blog"}
                    >
                      تصفح المزيد
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className={`${style.similarArticles} pt-5`}>
            <div
              className={`${style.mb40} d-flex align-items-center justify-content-between`}
            >
              <div className="d-flex align-items-center gap-3">
                <span
                  className={`${style.imageIcon} rounded-4 d-flex align-items-center justify-content-center`}
                >
                  <FaImages color="#ff6900" fontSize={20} />
                </span>
                <div>
                  <h2 className="fs-3 fw-bold text-white mb-0">
                    مقالات قد تعجبك
                  </h2>
                  <p className={`${style.exploreMore} text-sm mb-0`}>
                    استكشف المزيد من المحتوى المميز
                  </p>
                </div>
              </div>
              <Link
                  className={`${style.viewAll} d-none d-sm-flex align-items-center gap-2 text-decoration-none`}
                  to={"/blog"}
                >
                  عرض الكل <FaArrowLeftLong />
                </Link>
            </div>
            <div className="row mx-0 row-cols-1 row-cols-sm-2 row-cols-lg-3 gap-4">
              {similarArticles.map((article) => {
                return (
                  <Link
                  key={article.id}
                    className={`${style.similarArticle} position-relative rounded-4 overflow-hidden px-0 text-decoration-none`}
                    to={`/blog/${article.slug}`}
                  >
                    <div
                      className="position-relative overflow-hidden"
                      style={{ height: 192 + "px" }}
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className={`${style.image} w-100 h-100 object-fit-cover`}
                      />
                      <div
                        className={`${style.imageEffect} position-absolute top-0 bottom-0 start-0 end-0`}
                      ></div>
                      <div
                        className={`${style.categoryBadge} position-absolute py-1 text-white fw-bold rounded-pill`}
                      >
                        {article.category}
                      </div>
                    </div>
                    <div className={style.p20}>
                      <h3
                        className={`${style.articleTitle} fs-6 fw-bold text-white overflow-hidden`}
                      >
                        {article.title}
                      </h3>
                      <div
                        className={`${style.exploreMore} d-flex align-items-center justify-content-between text-sm`}
                      >
                        <span className="d-flex align-items-center gap-2">
                          <img
                            src={article.author.avatar}
                            alt={article.author.name}
                            className={`${style.articleAuthorImg} rounded-circle`}
                          />
                          {article.author.name}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
