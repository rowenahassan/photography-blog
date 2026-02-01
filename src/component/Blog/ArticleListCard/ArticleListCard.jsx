import { Link } from "react-router";
import style from "./ArticleListCard.module.css";
import { FaRegClock } from "react-icons/fa6";
import { MdOutlineCalendarToday } from "react-icons/md";
import { HiArrowNarrowLeft, HiOutlineArrowNarrowLeft } from "react-icons/hi";

export default function ArticleListCard({
  category,
  image,
  readTime,
  date,
  title,
  excerpt,
  authorImg,
  authorName,
  authorRole,
  slug,
}) {
  const formatArabicDate = (date) => {
    const [year, month, day] = date.split("-");
    const newDate = new Date(year, month - 1, day);

    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(newDate);
  };
  return (
    <>
      <article className={`${style.articleListCard} rounded-4 overflow-hidden`}>
        <Link
          className="d-flex flex-column flex-md-row text-decoration-none"
          to={`/blog/${slug}`}
        >
          <div
            className={`${style.articleListImg} position-relative w-full flex-shrink-0 overflow-hidden`}
          >
            <img
              src={image}
              alt={title}
              className={`w-100 h-100 object-fit-cover ${style.articleImg}`}
            />
            <div
              className={`${style.imgEffect} position-absolute top-0 bottom-0 start-0 end-0`}
            ></div>
          </div>
          <div
            className={`${style.articleListContent} p-4 d-flex flex-column justify-content-center`}
          >
            <div
              className={`${style.mb12} d-flex flex-wrap align-items-center gap-12`}
            >
              <span
                className={`${style.category} py-1 fw-semibold rounded-pill`}
              >
                {category}
              </span>
              <span
                className={`${style.colorGray} d-flex align-items-center gap-1 text-sm`}
              >
                <FaRegClock fontSize={16} /> {readTime}
              </span>
              <span
                className={`${style.colorGray} d-flex align-items-center gap-1 text-sm`}
              >
                <MdOutlineCalendarToday fontSize={16} />{" "}
                {formatArabicDate(date)}
              </span>
            </div>
            <h2
              className={`${style.title} fw-bold text-white ${style.mb12} overflow-hidden`}
            >
              {title}
            </h2>
            <p className={`${style.subTitle} mb-3 overflow-hidden`}>
              {excerpt}
            </p>
            <div className="mt-auto d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-12">
                <img
                  src={authorImg}
                  alt={authorName}
                  className={`${style.authorImg} rounded-circle object-fit-cover`}
                />
                <div>
                  <p className="text-sm fw-semibold text-white mb-0">
                    {authorName}
                  </p>
                  <p className={`${style.authorRole} mb-0`}>{authorRole}</p>
                </div>
              </div>
              <span
                className={`${style.readArticle} d-none d-sm-inline-flex align-items-center gap-2 fw-semibold text-sm`}
              >
                اقرأ المقال<HiOutlineArrowNarrowLeft fontSize={20}/>
              </span>
            </div>
          </div>
        </Link>
      </article>
    </>
  );
}
