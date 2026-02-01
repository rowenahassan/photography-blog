import React from "react";
import style from "./SelectedArticleCard.module.css";
import { Link } from "react-router";
import { FaArrowLeftLong, FaRegClock, FaStar } from "react-icons/fa6";
export default function SelectedArticleCard({
  image,
  category,
  readTime,
  title,
  excerpt,
  authorImg,
  authorName,
  date,
  slug,
}) {
  const formatArabicDate = (date) => {
    const [year, month, day] = date.split("-");
    const newDate = new Date(year, month-1, day);
    
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(newDate);
  };
  return (
    <>
      <article className={`${style.card} position-relative overflow-hidden`}>
        <Link className="d-block text-decoration-none" to={`/blog/${slug}`}>
          <div className="row row-cols-1 row-cols-md-2 gap-0 mx-0">
            <div className="col px-0">
              <div
                className={`position-relative ${style.image} overflow-hidden`}
              >
                <img
                  src={image}
                  alt={title}
                  className={`w-100 h-100 object-fit-cover ${style.img}`}
                />
                <div
                  className={`position-absolute top-0 bottom-0 start-0 end-0 ${style.effect}`}
                ></div>
                <div className={`${style.featured} position-absolute`}>
                  <span className="d-inline-flex align-items-center text-white fw-semibold rounded-pill">
                    <FaStar /> مميز
                  </span>
                </div>
              </div>
            </div>
            <div className="col px-0">
              <div
                className={`${style.cardInfo} d-flex flex-column justify-content-between h-100`}
              >
                <div className="d-flex align-items-center gap-12 mb-3">
                  <span className="py-1 fw-semibold rounded-pill">
                    {category}
                  </span>
                  <span className="d-flex align-items-center gap-1 text-sm">
                    <FaRegClock /> {readTime}
                  </span>
                </div>
                <h2 className={`${style.title} fw-bold text-white mb-3`}>
                  {title}
                </h2>
                <p className={`${style.excerpt} mb-4 overflow-hidden`}>
                  {excerpt}
                </p>
                <div className="d-flex align-items-center justify-content-between mt-auto">
                  <div className="d-flex align-items-center gap-12">
                    <div className="position-relative">
                      <img
                        src={authorImg}
                        alt={authorName}
                        className={`${style.authorImg} rounded-circle object-fit-cover`}
                      />
                      <div
                        className={`${style.badgeCircle} position-absolute rounded-circle`}
                      ></div>
                    </div>
                    <div>
                      <p className="text-sm text-white fw-semibold mb-0">
                        {authorName}
                      </p>
                      <p className={style.date}>{formatArabicDate(date)}</p>
                    </div>
                  </div>
                  <span className={`${style.readArticle} d-inline-flex align-items-center gap-2 fw-semibold text-sm`}>
                    اقرأ المقال <FaArrowLeftLong />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </article>
    </>
  );
}
