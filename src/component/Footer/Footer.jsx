import "./Footer.css";
import { Link } from "react-router";
import data from "../../data/data.js";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub, FaHeart, FaLinkedin, FaYoutube } from "react-icons/fa";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="overflow-hidden">
      <div className="container px-3 px-sm-4">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 gap-5">
          <div className="col">
            <Link
              className="column1 text-decoration-none d-flex align-items-center gap-12 mb-4"
              to={"/"}
            >
              <div className="icon-logo d-flex justify-content-center align-items-center">
                <span className="text-white fw-bold">ع</span>
              </div>
              <span className="text-white fw-bold">{data.siteInfo.name}</span>
            </Link>
            <p className="mb-4">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="d-flex gap-2">
              <a
                href={data.siteInfo.social.twitter}
                target="_blank"
                className="d-flex justify-content-center align-items-center text-decoration-none"
              >
                <FaXTwitter fontSize={20} />
              </a>
              <a
                href={data.siteInfo.social.github}
                target="_blank"
                className="d-flex justify-content-center align-items-center text-decoration-none"
              >
                <FaGithub fontSize={20} />
              </a>
              <a
                href={data.siteInfo.social.linkedin}
                target="_blank"
                className="d-flex justify-content-center align-items-center text-decoration-none"
              >
                <FaLinkedin fontSize={20} />
              </a>
              <a
                href={data.siteInfo.social.youtube}
                target="_blank"
                className="d-flex justify-content-center align-items-center text-decoration-none"
              >
                <FaYoutube fontSize={20} />
              </a>
            </div>
          </div>
          <div className="col">
            <h3 className="text-white fw-semibold mb-4 d-flex align-items-center gap-2">
              <span className="rounded-pill"></span>استكشف
            </h3>
            <ul className="list-unstyled mb-0 pe-0">
              <li className="mb-3">
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  الرئيسية
                </Link>
              </li>
              <li className="mb-3">
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/blog"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/about"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  من نحن
                </Link>
              </li>
            </ul>
          </div>
          <div className="col">
            <h3 className="text-white fw-semibold mb-4 d-flex align-items-center gap-2">
              <span className="rounded-pill"></span>التصنيفات
            </h3>
            <ul className="list-unstyled mb-0 pe-0">
              <li className="mb-3">
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/blog?category=إضاءة"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  إضاءة
                </Link>
              </li>
              <li className="mb-3">
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/blog?category=بورتريه"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  بورتريه
                </Link>
              </li>
              <li className="mb-3">
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/blog?category=مناظر طبيعية"}
                >
                  <MdOutlineKeyboardArrowLeft />
                  مناظر طبيعية
                </Link>
              </li>
              <li>
                <Link
                  className="text-sm d-flex align-items-center gap-2 text-decoration-none"
                  to={"/blog?category=تقنيات"}
                >
                  <MdOutlineKeyboardArrowLeft /> تقنيات
                </Link>
              </li>
            </ul>
          </div>
          <div className="col">
            <h3 className="text-white fw-semibold mb-4 d-flex align-items-center gap-2">
              <span className="rounded-pill"></span>ابقى على اطلاع
            </h3>
            <p className="mb-3">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <form>
              <div>
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-100 px-3 text-white text-sm"
                />
              </div>
              <button
                type="submit"
                className="startReadingBtn text-sm w-100 fw-semibold text-white justify-content-center align-items-center d-inline-flex py-3 rounded-pill border-0"
              >
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="footerBottom">
        <div className="container px-3 px-sm-4 py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
            <p className="text-sm mb-0">© 2026 عدسة. صنع بكل <FaHeart color="#ff6900" />  جميع الحقوق محفوظة.</p>
            <div className="d-flex gap-4">
              <Link className="text-sm text-decoration-none" to={'/privacy'}>سياسة الخصوصية</Link>
              <Link className="text-sm text-decoration-none" to={'/terms'}>شروط الخدمة</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
