import React from "react";
import style from "./LatestArticleCard.module.css";
import { Link } from "react-router";
import { FaRegClock } from "react-icons/fa6";
import { MdKeyboardArrowLeft } from "react-icons/md";

export default function LatestArticleCard({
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
    const newDate = new Date(year, month-1, day);
    
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(newDate);
  };
  return (
    <>
      <div className={`${style.col} col px-0`}>
        <article className={`${style.card} overflow-hidden`}>
          <Link className="d-block text-decoration-none" to={`/blog/${slug}`}>
            <div className={`${style.image} position-relative overflow-hidden`}>
              <img
                src={image}
                alt={title}
                className={`${style.img} w-100 h-100 object-fit-cover`}
              />
              <div
                className={`position-absolute top-0 bottom-0 start-0 end-0 ${style.effect}`}
              ></div>
              <div className={`${style.category} position-absolute`}>
                <span className={`${style.badge} py-1 text-white fw-semibold rounded-pill`}>{category}</span>
              </div>
            </div>
            <div className="p-4">
                <div className={`d-flex align-items-center gap-12 text-sm ${style.top}`}>
                    <span className="d-flex align-items-center gap-1">
                        <FaRegClock width={16} height={16} />
                        {readTime}
                    </span>
                    <span className={`${style.circle} rounded-circle`}></span>
                    <span>{formatArabicDate(date)}</span>
                </div>
                <h3 className={`${style.title} fw-bold text-white overflow-hidden`}>{title}</h3>
                <p className={`${style.excerpt} overflow-hidden text-sm`}>{excerpt}</p>
                <div className={`${style.bottom} d-flex align-items-center justify-content-between pt-3`}>
                    <div className="d-flex align-items-center gap-12">
                        <img src={authorImg} alt={authorName} className={`${style.authorImg} rounded-circle object-fit-cover`} />
                        <div>
                            <p className="text-sm fw-medium text-white mb-0">{authorName}</p>
                            <p className={style.authorRole}>{authorRole}</p>
                        </div>
                    </div>
                    <div className={`${style.arrowLeftIcon} rounded-circle d-flex align-items-center justify-content-center`}>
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
