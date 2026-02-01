import { Link, NavLink } from "react-router";
import "./Navbar.css";
import iconImg from "../../assets/images/logo-GdqARQRt.png";
import data from "../../data/data.js";
import { FaBars } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-md fixed-top adasa-navbar">
      <div className="container">
        {/* Brand */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-3">
          <div className="logo-box overflow-hidden">
            <img
              src={iconImg}
              alt="Photography Logo"
              className="w-100 h-100 object-fit-cover"
            />
          </div>

          <div className="d-flex flex-column">
            <span className="brand-title">{data.siteInfo.name}</span>
            <span className="brand-subtitle d-none d-sm-block">
              {data.siteInfo.tagline}
            </span>
          </div>
        </Link>

        <div className="d-none d-md-flex align-items-center">
          <div className="desktopLinks d-flex align-items-center rounded-pill">
            <NavLink
              className={(active) =>
                active.isActive
                  ? "desktopNavLink text-sm desktopSelected rounded-pill text-decoration-none"
                  : "desktopNavLink text-sm desktopNotSelected rounded-pill text-decoration-none"
              }
              to={"/"}
            >الرئيسية</NavLink>
            <NavLink
              className={(active) =>
                active.isActive
                  ? "desktopNavLink text-sm desktopSelected rounded-pill text-decoration-none"
                  : "desktopNavLink text-sm desktopNotSelected rounded-pill text-decoration-none"
              }
              to={"/blog"}
            >المدونة</NavLink>
            <NavLink
              className={(active) =>
                active.isActive
                  ? "desktopNavLink text-sm desktopSelected rounded-pill text-decoration-none"
                  : "desktopNavLink text-sm desktopNotSelected rounded-pill text-decoration-none"
              }
              to={"/about"}
            >من نحن</NavLink>
          </div>
        </div>
        <div className="d-none d-md-flex align-items-center gap-12">
          <button className="searchBtn">
            <IoSearchSharp fontSize={20} />
          </button>
          <Link className="startReadingBtn text-sm fw-semibold text-white justify-content-center align-items-center d-inline-flex py-3 rounded-pill text-decoration-none" to={'/blog'}>ابدأ القراءة</Link>
        </div>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adasaNavbar"
        >
          <FaBars color="#A1A1A1" />
        </button>

        {/* Menu */}
        <div
          className="collapse navbar-collapse pb-4 pt-3 overflow-hidden"
          id="adasaNavbar"
        >
          <div className="menu rounded-4 p-3">
            <div className="d-flex flex-column">
              <NavLink
                className={(active) =>
                  active.isActive
                    ? "navlink selected text-decoration-none text-sm"
                    : "navlink notSelected text-decoration-none text-sm"
                }
                to={"/"}
              >
                الرئيسية
              </NavLink>
              <NavLink
                className={(active) =>
                  active.isActive
                    ? "navlink selected text-decoration-none text-sm"
                    : "navlink notSelected text-decoration-none text-sm"
                }
                to={"/blog"}
              >
                المدونة
              </NavLink>
              <NavLink
                className={(active) =>
                  active.isActive
                    ? "navlink selected text-decoration-none text-sm"
                    : "navlink notSelected text-decoration-none text-sm"
                }
                to={"/about"}
              >
                من نحن
              </NavLink>
              7
              <Link
                className="startReadingBtn text-sm fw-semibold text-white justify-content-center align-items-center d-inline-flex py-3 rounded-pill text-center mt-2 text-decoration-none"
                to={"/blog"}
              >
                ابدأ القراءة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
