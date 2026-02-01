import "./Home.css";
import data from "../../data/data.js";
import { Link } from "react-router";
import { HiOutlineArrowNarrowLeft, HiOutlineMail } from "react-icons/hi";
import { GrCircleInformation } from "react-icons/gr";
import {
  FaArrowLeftLong,
  FaMountainSun,
  FaNewspaper,
  FaSliders,
  FaSun,
  FaUser,
} from "react-icons/fa6";
import { FaFolderOpen, FaPenNib, FaUsers } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import SelectedArticleCard from "./SelectedArticleCard/SelectedArticleCard.jsx";
import LatestArticleCard from "./latestArticleCard/latestArticleCard.jsx";

export default function Home() {
  const featuredArticles = data.posts.filter((item) => item.featured);
  const LightingCategory = data.posts.filter(
    (item) => item.category == "إضاءة",
  );
  const portraitCategory = data.posts.filter(
    (item) => item.category == "بورتريه",
  );
  const landscapesCategory = data.posts.filter(
    (item) => item.category == "مناظر طبيعية",
  );
  const technologiesCategory = data.posts.filter(
    (item) => item.category == "تقنيات",
  );
  const equipmentCategory = data.posts.filter(
    (item) => item.category == "معدات",
  );
  const latestArticles = [...data.posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(3, 6);

  return (
    <>
      <section className="heroSection position-relative d-flex align-items-center overflow-hidden">
        <div className="backgroundImage position-absolute top-0 bottom-0 start-0 end-0"></div>
        <div className="effectTL position-absolute rounded-circle"></div>
        <div className="effectBR position-absolute rounded-circle"></div>
        <div className="effect position-absolute rounded-circle top-50 start-50 translate-middle"></div>
        <div className="container position-relative px-3 px-sm-4">
          <div className="heroContent text-center mx-auto">
            <div className="sectionLabel d-inline-flex align-items-center gap-2 px-3 py-2 text-sm fw-medium rounded-pill">
              <span className="position-relative d-flex">
                <span className="position-absolute d-inline-flex w-100 h-100 rounded-circle"></span>
                <span className="position-relative d-inline-flex rounded-circle"></span>
              </span>
              <span className="text-sm fw-medium">
                مرحباً بك في {data.siteInfo.name}
              </span>
            </div>
            <h1 className="fw-bold text-white mb-4">
              اكتشف <span>فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>
            <p className="mx-auto">
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </p>
            <div className="heroBtns d-flex flex-column flex-sm-row justify-content-center gap-3">
              <Link
                className="startReadingBtn py-3 fw-semibold text-white rounded-pill d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none"
                to={"/blog"}
              >
                استكشف المقالات
                <HiOutlineArrowNarrowLeft />
              </Link>
              <Link
                className="learnMore py-3 fw-semibold text-white rounded-pill d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none"
                to={"/about"}
              >
                <GrCircleInformation /> اعرف المزيد
              </Link>
            </div>
            <div className="row row-cols-2 row-cols-md-4 gap-3 mx-auto">
              <div className="col p-3">
                <FaNewspaper color="#ff6900" />
                <p className="fw-bold mb-0">+50</p>
                <p className="text-sm mb-0">مقالة</p>
              </div>
              <div className="col p-3">
                <FaUsers color="#ff6900" />
                <p className="fw-bold mb-0">+10ألف</p>
                <p className="text-sm mb-0">قارئ</p>
              </div>
              <div className="col p-3">
                <FaFolderOpen color="#ff6900" />
                <p className="fw-bold mb-0">4</p>
                <p className="text-sm mb-0">تصنيفات</p>
              </div>
              <div className="col p-3">
                <FaPenNib color="#ff6900" />
                <p className="fw-bold mb-0">6</p>
                <p className="text-sm mb-0">كاتب</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="selectedArticle position-relative overflow-hidden">
        <div className="effectTR position-absolute top-0 end-0 h-100"></div>
        <div className="container position-relative px-3 px-sm-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-5 gap-3">
            <div>
              <div className="sectionLabel mb-3 d-inline-flex align-items-center gap-2 px-3 py-2 text-sm fw-medium rounded-pill">
                <span className="position-relative d-flex">
                  <span className="position-absolute d-inline-flex w-100 h-100 rounded-circle"></span>
                  <span className="position-relative d-inline-flex rounded-circle"></span>
                </span>
                <span className="text-sm fw-medium me-2">مميز</span>
              </div>
              <h2 className="sectionTitle text-white fw-bold mb-0">
                مقالات مختارة
              </h2>
              <p className="sectionSubtitle mt-3 mb-0">
                محتوى منتقى لبدء رحلة تعلمك
              </p>
            </div>
            <Link
              className="viewAll d-inline-flex align-items-center gap-2 text-white fw-medium text-decoration-none"
              to={"/blog"}
            >
              عرض الكل <MdKeyboardArrowLeft />
            </Link>
          </div>
          <div>
            {featuredArticles.map((item) => {
              return (
                <SelectedArticleCard
                  key={item.id}
                  image={item.image}
                  category={item.category}
                  readTime={item.readTime}
                  title={item.title}
                  excerpt={item.excerpt}
                  authorImg={item.author.avatar}
                  authorName={item.author.name}
                  date={item.date}
                  slug={item.slug}
                />
              );
            })}
          </div>
        </div>
      </section>
      <section className="categoriesSection position-relative">
        <div className="container px-3 px-sm-4">
          <div className="text-center mb-5">
            <div className="sectionLabel mb-3 d-inline-flex align-items-center gap-2 px-3 py-2 text-sm fw-medium rounded-pill">
              <span className="position-relative d-flex">
                <span className="position-absolute d-inline-flex w-100 h-100 rounded-circle"></span>
                <span className="position-relative d-inline-flex rounded-circle"></span>
              </span>
              <span className="text-sm fw-medium me-2">التصنيفات</span>
            </div>
            <h2 className="sectionTitle text-white fw-bold mb-0">
              استكشف حسب الموضوع
            </h2>
            <p className="sectionSubtitle mt-3 mb-0">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>
          <div className="row row-cols-2 row-cols-md-4 gap-3 gap-md-4 mx-0">
            <div className="col px-0">
              <Link
                className="categoryCard text-decoration-none position-relative d-block p-4 rounded-4 overflow-hidden"
                to={"/blog?category=إضاءة"}
              >
                <div className="layer position-absolute top-0 bottom-0 start-0 end-0"></div>
                <div className="position-relative z-3">
                  <div className="icon d-flex align-items-center justify-content-center mb-3">
                    <FaSun />
                  </div>
                  <h3 className="fw-bold text-white mb-1">إضاءة</h3>
                  <p className="text-sm mb-0">
                    {LightingCategory.length} مقالة
                  </p>
                  <div className="arrowIcon position-absolute rounded-circle d-flex align-items-center justify-content-center">
                    <MdKeyboardArrowLeft color="white" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="col px-0">
              <Link
                className="categoryCard text-decoration-none position-relative d-block p-4 rounded-4 overflow-hidden"
                to={"/blog?category=بورتريه"}
              >
                <div className="layer position-absolute top-0 bottom-0 start-0 end-0"></div>
                <div className="position-relative z-3">
                  <div className="icon d-flex align-items-center justify-content-center mb-3">
                    <FaUser />
                  </div>
                  <h3 className="fw-bold text-white mb-1">بورتريه</h3>
                  <p className="text-sm mb-0">
                    {portraitCategory.length} مقالة
                  </p>
                  <div className="arrowIcon position-absolute rounded-circle d-flex align-items-center justify-content-center">
                    <MdKeyboardArrowLeft color="white" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="col px-0">
              <Link
                className="categoryCard text-decoration-none position-relative d-block p-4 rounded-4 overflow-hidden"
                to={"/blog?category=مناظر طبيعية"}
              >
                <div className="layer position-absolute top-0 bottom-0 start-0 end-0"></div>
                <div className="position-relative z-3">
                  <div className="icon d-flex align-items-center justify-content-center mb-3">
                    <FaMountainSun />
                  </div>
                  <h3 className="fw-bold text-white mb-1">مناظر طبيعية</h3>
                  <p className="text-sm mb-0">
                    {landscapesCategory.length} مقالة
                  </p>
                  <div className="arrowIcon position-absolute rounded-circle d-flex align-items-center justify-content-center">
                    <MdKeyboardArrowLeft color="white" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="col px-0">
              <Link
                className="categoryCard text-decoration-none position-relative d-block p-4 rounded-4 overflow-hidden"
                to={"/blog?category=تقنيات"}
              >
                <div className="layer position-absolute top-0 bottom-0 start-0 end-0"></div>
                <div className="position-relative z-3">
                  <div className="icon d-flex align-items-center justify-content-center mb-3">
                    <FaSliders />
                  </div>
                  <h3 className="fw-bold text-white mb-1">تقنيات</h3>
                  <p className="text-sm mb-0">
                    {technologiesCategory.length} مقالة
                  </p>
                  <div className="arrowIcon position-absolute rounded-circle d-flex align-items-center justify-content-center">
                    <MdKeyboardArrowLeft color="white" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="col px-0">
              <Link
                className="categoryCard text-decoration-none position-relative d-block p-4 rounded-4 overflow-hidden"
                to={"/blog?category=معدات"}
              >
                <div className="layer position-absolute top-0 bottom-0 start-0 end-0"></div>
                <div className="position-relative z-3">
                  <div className="icon d-flex align-items-center justify-content-center mb-3">
                    <FaSun />
                  </div>
                  <h3 className="fw-bold text-white mb-1">معدات</h3>
                  <p className="text-sm mb-0">
                    {equipmentCategory.length} مقالة
                  </p>
                  <div className="arrowIcon position-absolute rounded-circle d-flex align-items-center justify-content-center">
                    <MdKeyboardArrowLeft color="white" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="latestArticles position-relative overflow-hidden">
        <div className="container position-relative px-3 px-sm-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-5 gap-3">
            <div>
              <div className="sectionLabel mb-3 d-inline-flex align-items-center gap-2 px-3 py-2 text-sm fw-medium rounded-pill">
                <span className="position-relative d-flex">
                  <span className="position-absolute d-inline-flex w-100 h-100 rounded-circle"></span>
                  <span className="position-relative d-inline-flex rounded-circle"></span>
                </span>
                <span className="text-sm fw-medium me-2">الأحدث</span>
              </div>
              <h2 className="sectionTitle text-white fw-bold mb-0">
                أحدث المقالات
              </h2>
              <p className="sectionSubtitle mt-3 mb-0">
                محتوى جديد طازج من المطبعة
              </p>
            </div>
            <Link
              className="viewAllArticles d-inline-flex align-items-center gap-2 fw-semibold fw-medium text-decoration-none"
              to={"/blog"}
            >
              عرض جميع المقالات <FaArrowLeftLong />
            </Link>
          </div>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 mx-0">
            {latestArticles.map((item) => {
              return (
                <LatestArticleCard
                  key={item.id}
                  category={item.category}
                  image={item.image}
                  readTime={item.readTime}
                  date={item.date}
                  title={item.title}
                  excerpt={item.excerpt}
                  authorImg={item.author.avatar}
                  authorName={item.author.name}
                  authorRole={item.author.role}
                  slug={item.slug}
                />
              );
            })}
          </div>
        </div>
      </section>
      <section className="subscribeSection position-relative overflow-hidden">
            <div className="layer position-absolute top-0 start-50 rounded-circle"></div>
            <div className="container position-relative px-3 px-sm-4">
              <div className="subscribeSectionContent text-center p-md-5">
                <div className="emailIcon rounded-4 d-flex align-items-center justify-content-center mx-auto mb-4">
                  <HiOutlineMail color="white" />
                </div>
                <h2 className="fw-bold text-white mb-3">اشترك في <span className="text-gradiant">نشرتنا الإخبارية</span></h2>
                <p className="mx-auto">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
                <form className="d-flex flex-column flex-sm-row gap-12 mx-auto mb-4">
                  <input type="email" placeholder="أدخل بريدك الإلكتروني" className="py-3 text-white" />
                  <button type="submit" className="py-3 text-white fw-semibold">اشترك الآن</button>
                </form>
                <div className="subscribeBottom d-flex flex-wrap align-items-center justify-content-center gap-3 text-sm">
                  <div className="d-flex align-items-center gap-3">
                    <div className="d-flex">
                      {featuredArticles.map((item) => {
                        return(
                          <img src={item.author.avatar} alt={item.author.name} className="rounded-circle"/>
                        )
                      })}
                    </div>
                    <span>
                      انضم لـ <span className="text-white fw-medium">+10,000</span> مصور
                    </span>
                  </div>
                  <span className="d-none d-sm-inline">•</span>
                  <span>بدون إزعاج</span>
                  <span className="d-none d-sm-inline">•</span>
                  <span>إلغاء الاشتراك في أي وقت</span>
                </div>
              </div>
            </div>
      </section>
    </>
  );
}
