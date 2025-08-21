import { Link } from "react-router";
import { motion } from "motion/react";

export function SideBar({ onClose }: { onClose: () => void }) {
  return (
    <>
      <motion.div
        initial={{ y: "-100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "-100%", opacity: 0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 0.3,
        }}
        className="w-full h-130 bg-sidebar absolute top-0 left-0 
                    rounded-bl-4xl rounded-br-4xl drop-shadow-secondary-show
                    backdrop-blur-3xl z-50"
      >
        <div className="flex flex-row px-4 py-5 items-center pt-10">
          <span className="text-white flex justify-center items-center -px-4 gap-2 text-4xl">
            <svg
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 30 30"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_13_6637)">
                <path
                  d="M15 26.25V21.25"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15 16.25V11.25"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15 6.25V3.75"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12.5 26.25H17.5"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 6.25V11.25H23.75L26.25 8.75L23.75 6.25H10Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17.5 16.25V21.25H7.5L5 18.75L7.5 16.25H17.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_13_6637">
                  <rect width="30" height="30" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Меню
          </span>
          <button
            onClick={onClose}
            className="absolute right-3 
            rounded-xl transition-all
            z-1
            bg-neutral-400/50
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 33 33"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_17_60)">
                <path
                  d="M24.75 8.25L8.25 24.75"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.25 8.25L24.75 24.75"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_17_60">
                  <rect width="40" height="40" rx="10" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>

        <div className="absolute px-4 flex items-start justify-center flex-col pt-5 gap-5">
          <Link to="/" onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="33"
              height="33"
              viewBox="0 0 33 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_8_27573)">
                <path
                  d="M6.875 16.5H4.125L16.5 4.125L28.875 16.5H26.125"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.875 16.5V26.125C6.875 26.8543 7.16473 27.5538 7.68046 28.0695C8.19618 28.5853 8.89565 28.875 9.625 28.875H23.375C24.1043 28.875 24.8038 28.5853 25.3195 28.0695C25.8353 27.5538 26.125 26.8543 26.125 26.125V16.5"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.75 16.5H19.25V22H13.75V16.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_8_27573">
                  <rect width="33" height="33" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Главная
          </Link>
          <Link to="/task" onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="33"
              height="33"
              fill="none"
              viewBox="0 0 33 33"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_11_4001)">
                <path
                  d="M8.25 27.5C8.25 26.7707 7.96027 26.0712 7.44454 25.5555C6.92882 25.0397 6.22935 24.75 5.5 24.75C4.77065 24.75 4.07118 25.0397 3.55546 25.5555C3.03973 26.0712 2.75 26.7707 2.75 27.5C2.75 28.2293 3.03973 28.9288 3.55546 29.4445C4.07118 29.9603 4.77065 30.25 5.5 30.25C6.22935 30.25 6.92882 29.9603 7.44454 29.4445C7.96027 28.9288 8.25 28.2293 8.25 27.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 5.5C22 4.77065 21.7103 4.07118 21.1945 3.55546C20.6788 3.03973 19.9793 2.75 19.25 2.75C18.5207 2.75 17.8212 3.03973 17.3055 3.55546C16.7897 4.07118 16.5 4.77065 16.5 5.5C16.5 6.22935 16.7897 6.92882 17.3055 7.44454C17.8212 7.96027 18.5207 8.25 19.25 8.25C19.9793 8.25 20.6788 7.96027 21.1945 7.44454C21.7103 6.92882 22 6.22935 22 5.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 27.5C22 26.7707 21.7103 26.0712 21.1945 25.5555C20.6788 25.0397 19.9793 24.75 19.25 24.75C18.5207 24.75 17.8212 25.0397 17.3055 25.5555C16.7897 26.0712 16.5 26.7707 16.5 27.5C16.5 28.2293 16.7897 28.9288 17.3055 29.4445C17.8212 29.9603 18.5207 30.25 19.25 30.25C19.9793 30.25 20.6788 29.9603 21.1945 29.4445C21.7103 28.9288 22 28.2293 22 27.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.125 16.5C15.125 15.7707 14.8353 15.0712 14.3195 14.5555C13.8038 14.0397 13.1043 13.75 12.375 13.75C11.6457 13.75 10.9462 14.0397 10.4305 14.5555C9.91473 15.0712 9.625 15.7707 9.625 16.5C9.625 17.2293 9.91473 17.9288 10.4305 18.4445C10.9462 18.9603 11.6457 19.25 12.375 19.25C13.1043 19.25 13.8038 18.9603 14.3195 18.4445C14.8353 17.9288 15.125 17.2293 15.125 16.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M28.875 16.5C28.875 15.7707 28.5853 15.0712 28.0695 14.5555C27.5538 14.0397 26.8543 13.75 26.125 13.75C25.3957 13.75 24.6962 14.0397 24.1805 14.5555C23.6647 15.0712 23.375 15.7707 23.375 16.5C23.375 17.2293 23.6647 17.9288 24.1805 18.4445C24.6962 18.9603 25.3957 19.25 26.125 19.25C26.8543 19.25 27.5538 18.9603 28.0695 18.4445C28.5853 17.9288 28.875 17.2293 28.875 16.5Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.95557 25.171L10.9156 18.8378"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.8359 14.1669L17.7918 7.83643"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.8413 18.8445L17.7958 25.1695"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M20.7109 7.83777L24.6723 14.1765"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_11_4001">
                  <rect width="33" height="33" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Мои задачи
          </Link>
          <Link to="/music" onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="33"
              height="33"
              viewBox="0 0 33 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_11_4019)">
                <path
                  d="M15.125 23.375C15.125 23.9167 15.2317 24.4531 15.439 24.9536C15.6463 25.454 15.9501 25.9088 16.3332 26.2918C16.7162 26.6749 17.171 26.9787 17.6714 27.186C18.1719 27.3933 18.7083 27.5 19.25 27.5C19.7917 27.5 20.3281 27.3933 20.8286 27.186C21.329 26.9787 21.7838 26.6749 22.1668 26.2918C22.5499 25.9088 22.8537 25.454 23.061 24.9536C23.2683 24.4531 23.375 23.9167 23.375 23.375C23.375 22.8333 23.2683 22.2969 23.061 21.7964C22.8537 21.296 22.5499 20.8412 22.1668 20.4582C21.7838 20.0751 21.329 19.7713 20.8286 19.564C20.3281 19.3567 19.7917 19.25 19.25 19.25C18.7083 19.25 18.1719 19.3567 17.6714 19.564C17.171 19.7713 16.7162 20.0751 16.3332 20.4582C15.9501 20.8412 15.6463 21.296 15.439 21.7964C15.2317 22.2969 15.125 22.8333 15.125 23.375Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M23.375 23.375V5.5H28.875"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17.875 6.875H4.125"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M4.125 12.375H17.875"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12.375 17.875H4.125"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_11_4019">
                  <rect width="33" height="33" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Моя музыка
          </Link>
          <Link to='/settings' onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="30"
              height="30"
              fill="none"
              viewBox="0 0 30 30"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_8_27637)">
                <path
                  d="M15.0038 26.25C14.0888 26.2513 13.1725 25.7025 12.9062 24.6038C12.8264 24.274 12.6697 23.9678 12.4491 23.71C12.2285 23.4522 11.9501 23.2502 11.6367 23.1203C11.3232 22.9905 10.9835 22.9364 10.6453 22.9627C10.307 22.9889 9.97969 23.0946 9.69 23.2713C7.76125 24.4463 5.5525 22.2387 6.7275 20.3087C6.90388 20.0192 7.00944 19.6921 7.0356 19.354C7.06177 19.016 7.0078 18.6765 6.87809 18.3633C6.74838 18.05 6.54658 17.7718 6.28909 17.5512C6.03161 17.3306 5.7257 17.1739 5.39625 17.0938C3.20125 16.5613 3.20125 13.4387 5.39625 12.9062C5.726 12.8264 6.03222 12.6697 6.29 12.4491C6.54778 12.2285 6.74982 11.9501 6.87968 11.6367C7.00955 11.3232 7.06356 10.9835 7.03734 10.6453C7.01111 10.307 6.90538 9.97969 6.72875 9.69C5.55375 7.76125 7.76125 5.5525 9.69125 6.7275C10.9412 7.4875 12.5612 6.815 12.9062 5.39625C13.4387 3.20125 16.5613 3.20125 17.0938 5.39625C17.1736 5.726 17.3303 6.03222 17.5509 6.29C17.7715 6.54778 18.0499 6.74982 18.3633 6.87968C18.6768 7.00955 19.0165 7.06356 19.3547 7.03734C19.693 7.01111 20.0203 6.90538 20.31 6.72875C22.2387 5.55375 24.4475 7.76125 23.2725 9.69125C23.0961 9.98082 22.9906 10.3079 22.9644 10.646C22.9382 10.984 22.9922 11.3235 23.1219 11.6367C23.2516 11.95 23.4534 12.2282 23.7109 12.4488C23.9684 12.6694 24.2743 12.8261 24.6038 12.9062C25.7113 13.175 26.26 14.1025 26.2512 15.0238"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11.25 15C11.25 15.9946 11.6451 16.9484 12.3483 17.6517C13.0516 18.3549 14.0054 18.75 15 18.75C15.9946 18.75 16.9484 18.3549 17.6517 17.6517C18.3549 16.9484 18.75 15.9946 18.75 15C18.75 14.0054 18.3549 13.0516 17.6517 12.3483C16.9484 11.6451 15.9946 11.25 15 11.25C14.0054 11.25 13.0516 11.6451 12.3483 12.3483C11.6451 13.0516 11.25 14.0054 11.25 15Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M21.25 23.75C21.25 24.413 21.5134 25.0489 21.9822 25.5178C22.4511 25.9866 23.087 26.25 23.75 26.25C24.413 26.25 25.0489 25.9866 25.5178 25.5178C25.9866 25.0489 26.25 24.413 26.25 23.75C26.25 23.087 25.9866 22.4511 25.5178 21.9822C25.0489 21.5134 24.413 21.25 23.75 21.25C23.087 21.25 22.4511 21.5134 21.9822 21.9822C21.5134 22.4511 21.25 23.087 21.25 23.75Z"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M23.75 19.375V21.25"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M23.75 26.25V28.125"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M27.5417 21.5625L25.918 22.5"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M21.5859 25L19.9609 25.9375"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.9609 21.5625L21.5859 22.5"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M25.918 25L27.543 25.9375"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_8_27637">
                  <rect width="30" height="30" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Настройки
          </Link>
          <Link
            to="https://t.me/uniontodo_app"
            target="_blank"
            onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="33"
              height="33"
              viewBox="0 0 33 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_11_4027)">
                <path
                  d="M20.625 13.75L15.125 19.25L23.375 27.5L28.875 5.5L4.125 15.125L9.625 17.875L12.375 26.125L16.5 20.625"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_11_4027">
                  <rect width="33" height="33" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Телеграм
          </Link>
          <Link
            to="google.com"
            target="_blank"
            onClick={onClose}
            className="flex items-center text-white 
            text-2xl gap-5 px-5 py-2
            rounded-2xl
            active:bg-gray-500
            focus-visible:bg-gray-500">
            <svg
              width="28"
              height="26"
              viewBox="0 0 28 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_13_6627)">
                <path
                  d="M23.9394 12.9105V16.1381C23.9394 16.4235 23.8193 16.6971 23.6055 16.8989C23.3917 17.1007 23.1018 17.214 22.7994 17.214H4.55989C4.25755 17.214 3.9676 17.1007 3.75381 16.8989C3.54003 16.6971 3.41992 16.4235 3.41992 16.1381V5.37938C3.41992 5.09404 3.54003 4.82039 3.75381 4.61862C3.9676 4.41686 4.25755 4.3035 4.55989 4.3035H14.8196"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.9798 21.5175H19.3795"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10.2597 17.214V21.5175"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17.0996 17.214V21.5175"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.3795 4.3035H23.9394V8.60701"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M18.2396 9.68288L23.9394 4.3035"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_13_6627">
                  <rect width="27.3593" height="25.821" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Наш сайт
          </Link>
        </div>
      </motion.div>
    </>
  );
}
