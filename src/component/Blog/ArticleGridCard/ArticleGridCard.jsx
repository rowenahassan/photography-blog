import style from "./ArticleGridCard.module.css";
import { Link } from "react-router";
import { FaRegClock } from "react-icons/fa6";
import { MdKeyboardArrowLeft } from "react-icons/md";

export default function ArticleGridCard({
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
      
       <div className={`col px-0 ${style.col}`}>
         <article className={`${style.articleGridCard} h-100 overflow-hidden`}>
          <Link className="d-block text-decoration-none" to={`/blog/${slug}`}>
            <div
              className={`${style.articleGridImg} position-relative overflow-hidden`}
            >
              <img
                src={image}
                alt={title}
                className={`${style.articleImg} w-100 h-100 object-fit-cover`}
              />
              <div
                className={`${style.imgEffect} position-absolute top-0 bottom-0 start-0 end-0`}
              ></div>
              <div className={`${style.categoryBadge} position-absolute`}>
                <span
                  className={`${style.category} py-1 text-white fw-semibold rounded-pill`}
                >{category}</span>
              </div>
            </div>
            <div className="p-4">
              <div
                className={`${style.contentTop} d-flex align-items-center gap-12 text-sm`}
              >
                <span className="d-flex align-items-center gap-1">
                  <FaRegClock fontSize={16} /> {readTime}
                </span>
                <span className={`${style.dot} rounded-circle`}></span>
                <span>{formatArabicDate(date)}</span>
              </div>
              <h3
                className={`${style.title} fw-bold text-white overflow-hidden`}
              >
                {title}
              </h3>
              <p className={`${style.subTitle} overflow-hidden text-sm`}>
                {excerpt}
              </p>
              <div
                className={`${style.contentBottom} d-flex justify-content-between align-items-center pt-3`}
              >
                <div className="d-flex align-items-center gap-12">
                  <img
                    src={authorImg}
                    alt={authorName}
                    className={`${style.authorImg} rounded-circle object-fit-cover`}
                  />
                  <div>
                    <p className="text-sm fw-medium text-white mb-0">{authorName}</p>
                    <p className={`${style.authorRole} mb-0`}>{authorRole}</p>
                  </div>
                </div>
                <div
                  className={`${style.arrowLeftIcon} rounded-circle d-flex align-items-center justify-content-center`}
                >
                  <MdKeyboardArrowLeft />
                </div>
              </div>
            </div>
          </Link>
        </article>
       </div>
    </>
  );
}
