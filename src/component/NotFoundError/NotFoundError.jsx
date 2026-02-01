import { TbMoodSad } from 'react-icons/tb'
import style from './NotFoundError.module.css'
import 'animate.css'
import { Link } from 'react-router'
import { AiOutlineHome } from 'react-icons/ai'
import { HiOutlineNewspaper } from 'react-icons/hi'
export default function NotFoundError() {
  return (
    <>
      <div className={`${style.notFoundPage} d-flex align-items-center justify-content-center position-relative overflow-hidden`}>
        <div className={`${style.background} position-absolute top-0 bottom-0 start-0 end-0`}></div>
        <div className=' position-absolute top-0 bottom-0 start-0 end-0 opacity-50'>
          <div className={`${style.animateTL} position-absolute rounded-circle`}></div>
          <div className={`${style.animateBR} position-absolute rounded-circle`}></div>
        </div>
        <div className={`${style.notFoundContent} position-relative text-center px-3 mx-auto`}>
          <div className='position-relative mb-4'>
            <h1 className={`${style.error404} lh-1`}>404</h1>
          </div>
          <div className={`${style.icon} position-relative mx-auto`}>
            <div className={`${style.bgIcon} position-absolute top-0 bottom-0 start-0 end-0 rounded-circle`}></div>
            <div className='position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'>
              <TbMoodSad fontSize={56} color='#ff6900' />
            </div>
            <div className={`${style.animateBounce} position-absolute rounded-3`}></div>
            <div className={`${style.animatePulse} position-absolute rounded-circle`}></div>
          </div>
          <h2 className={`${style.excuseMe} fw-bold text-white mb-3`}>عفواً! الصفحة غير موجودة</h2>
          <p className={`${style.message}`}>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>
          <div className='d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5'>
            <Link className='startReadingBtn text-decoration-none d-inline-flex align-items-center justify-content-center gap-2 fw-semibold text-white py-3 rounded-pill' to={'/'}>
            <AiOutlineHome fontSize={20} /> الذهاب للرئيسية</Link>
            <Link className='learnMore text-decoration-none d-inline-flex align-items-center justify-content-center gap-2 fw-semibold text-white py-3 rounded-pill' to={'/blog'}>
            <HiOutlineNewspaper fontSize={20} /> تصفح المقالات</Link>
          </div>
          <div className={`${style.moreInfo}`}>
            <p className={`${style.text73} text-sm mb-3`}>قد تجد هذه مفيدة:</p>
            <div className='d-flex flex-wrap justify-content-center gap-3 text-sm'>
              <Link className={`${style.moreLink} fw-medium text-decoration-none`} to={'/blog'}>المدونة</Link>
              <span className={style.text52}>•</span>
              <Link className={`${style.moreLink} fw-medium text-decoration-none`} to={'/about'}>من نحن</Link>
              <span className={style.text52}>•</span>
              <Link className={`${style.moreLink} fw-medium text-decoration-none`} to={'/privacy'}>الخصوصية</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
