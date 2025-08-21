import { Link } from "react-router";

export function HomeBar() {
  return (
    <>
      <div className="bg-primary flex flex-row gap-3 py-1 px-2 rounded-3xl">
        <Link to="/statistics" className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_18_107)">
              <path
                d="M3.75 3.75V26.25H26.25"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.75 18.75C8.75 19.413 9.01339 20.0489 9.48223 20.5178C9.95107 20.9866 10.587 21.25 11.25 21.25C11.913 21.25 12.5489 20.9866 13.0178 20.5178C13.4866 20.0489 13.75 19.413 13.75 18.75C13.75 18.087 13.4866 17.4511 13.0178 16.9822C12.5489 16.5134 11.913 16.25 11.25 16.25C10.587 16.25 9.95107 16.5134 9.48223 16.9822C9.01339 17.4511 8.75 18.087 8.75 18.75Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M13.75 6.25C13.75 6.91304 14.0134 7.54893 14.4822 8.01777C14.9511 8.48661 15.587 8.75 16.25 8.75C16.913 8.75 17.5489 8.48661 18.0178 8.01777C18.4866 7.54893 18.75 6.91304 18.75 6.25C18.75 5.58696 18.4866 4.95107 18.0178 4.48223C17.5489 4.01339 16.913 3.75 16.25 3.75C15.587 3.75 14.9511 4.01339 14.4822 4.48223C14.0134 4.95107 13.75 5.58696 13.75 6.25Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M20 15C20 15.663 20.2634 16.2989 20.7322 16.7678C21.2011 17.2366 21.837 17.5 22.5 17.5C23.163 17.5 23.7989 17.2366 24.2678 16.7678C24.7366 16.2989 25 15.663 25 15C25 14.337 24.7366 13.7011 24.2678 13.2322C23.7989 12.7634 23.163 12.5 22.5 12.5C21.837 12.5 21.2011 12.7634 20.7322 13.2322C20.2634 13.7011 20 14.337 20 15Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M26.25 3.75L18.75 5.625"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.6416 8.31299L21.1054 12.9317"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M20 15.625L13.75 18.125"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_18_107">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
        <Link to="/donate" className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_18_123)">
              <path
                d="M3.75 15C3.75 16.4774 4.04099 17.9403 4.60636 19.3052C5.17172 20.6701 6.00039 21.9103 7.04505 22.955C8.08971 23.9996 9.3299 24.8283 10.6948 25.3936C12.0597 25.959 13.5226 26.25 15 26.25C16.4774 26.25 17.9403 25.959 19.3052 25.3936C20.6701 24.8283 21.9103 23.9996 22.955 22.955C23.9996 21.9103 24.8283 20.6701 25.3936 19.3052C25.959 17.9403 26.25 16.4774 26.25 15C26.25 13.5226 25.959 12.0597 25.3936 10.6948C24.8283 9.3299 23.9996 8.08971 22.955 7.04505C21.9103 6.00039 20.6701 5.17172 19.3052 4.60636C17.9403 4.04099 16.4774 3.75 15 3.75C13.5226 3.75 12.0597 4.04099 10.6948 4.60636C9.3299 5.17172 8.08971 6.00039 7.04505 7.04505C6.00039 8.08971 5.17172 9.3299 4.60636 10.6948C4.04099 12.0597 3.75 13.5226 3.75 15Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M18.5 11.25C18.2736 10.8572 17.9446 10.5334 17.5482 10.3132C17.1519 10.093 16.7031 9.98474 16.25 10H13.75C13.087 10 12.4511 10.2634 11.9822 10.7322C11.5134 11.2011 11.25 11.837 11.25 12.5C11.25 13.163 11.5134 13.7989 11.9822 14.2678C12.4511 14.7366 13.087 15 13.75 15H16.25C16.913 15 17.5489 15.2634 18.0178 15.7322C18.4866 16.2011 18.75 16.837 18.75 17.5C18.75 18.163 18.4866 18.7989 18.0178 19.2678C17.5489 19.7366 16.913 20 16.25 20H13.75C13.2969 20.0153 12.8481 19.907 12.4518 19.6868C12.0554 19.4666 11.7264 19.1428 11.5 18.75"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15 8.75V21.25"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_18_123">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
        <Link to="/about" className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_18_129)">
              <path
                d="M15 11.25H15.0125"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M13.75 15H15V20H16.25"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15 3.75C24 3.75 26.25 6 26.25 15C26.25 24 24 26.25 15 26.25C6 26.25 3.75 24 3.75 15C3.75 6 6 3.75 15 3.75Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_18_129">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
        <Link to="https://github.com/werobin05/Union-Todo" target="_blank" 
            className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_19_135)">
              <path
                d="M10 11.25L13.75 15L10 18.75"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M16.25 18.75H20"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M3.75 7.5C3.75 6.83696 4.01339 6.20107 4.48223 5.73223C4.95107 5.26339 5.58696 5 6.25 5H23.75C24.413 5 25.0489 5.26339 25.5178 5.73223C25.9866 6.20107 26.25 6.83696 26.25 7.5V22.5C26.25 23.163 25.9866 23.7989 25.5178 24.2678C25.0489 24.7366 24.413 25 23.75 25H6.25C5.58696 25 4.95107 24.7366 4.48223 24.2678C4.01339 23.7989 3.75 23.163 3.75 22.5V7.5Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_19_135">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
        <Link to="" className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_19_141)">
              <path
                d="M3.75 15C3.75 15.9946 4.14509 16.9484 4.84835 17.6517C5.55161 18.3549 6.50544 18.75 7.5 18.75C8.49456 18.75 9.44839 18.3549 10.1517 17.6517C10.8549 16.9484 11.25 15.9946 11.25 15C11.25 14.0054 10.8549 13.0516 10.1517 12.3483C9.44839 11.6451 8.49456 11.25 7.5 11.25C6.50544 11.25 5.55161 11.6451 4.84835 12.3483C4.14509 13.0516 3.75 14.0054 3.75 15Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M18.75 7.5C18.75 8.49456 19.1451 9.44839 19.8483 10.1517C20.5516 10.8549 21.5054 11.25 22.5 11.25C23.4946 11.25 24.4484 10.8549 25.1517 10.1517C25.8549 9.44839 26.25 8.49456 26.25 7.5C26.25 6.50544 25.8549 5.55161 25.1517 4.84835C24.4484 4.14509 23.4946 3.75 22.5 3.75C21.5054 3.75 20.5516 4.14509 19.8483 4.84835C19.1451 5.55161 18.75 6.50544 18.75 7.5Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M18.75 22.5C18.75 23.4946 19.1451 24.4484 19.8483 25.1517C20.5516 25.8549 21.5054 26.25 22.5 26.25C23.4946 26.25 24.4484 25.8549 25.1517 25.1517C25.8549 24.4484 26.25 23.4946 26.25 22.5C26.25 21.5054 25.8549 20.5516 25.1517 19.8483C24.4484 19.1451 23.4946 18.75 22.5 18.75C21.5054 18.75 20.5516 19.1451 19.8483 19.8483C19.1451 20.5516 18.75 21.5054 18.75 22.5Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10.874 13.376L19.124 9.12598"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10.874 16.626L19.124 20.876"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_19_141">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
        <Link to="/offer" className="p-2 rounded-2xl active:bg-slate-700
            focus-visible:bg-slate-700">
          <svg
            width="35"
            height="35"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_20_149)">
              <path
                d="M12.5 25C12.5 25.663 12.7634 26.2989 13.2322 26.7678C13.7011 27.2366 14.337 27.5 15 27.5C15.663 27.5 16.2989 27.2366 16.7678 26.7678C17.2366 26.2989 17.5 25.663 17.5 25C17.5 24.337 17.2366 23.7011 16.7678 23.2322C16.2989 22.7634 15.663 22.5 15 22.5C14.337 22.5 13.7011 22.7634 13.2322 23.2322C12.7634 23.7011 12.5 24.337 12.5 25Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.5 25H5"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.5 25H25"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15 18.75L12.5 16.25H8.75C8.41848 16.25 8.10054 16.1183 7.86612 15.8839C7.6317 15.6495 7.5 15.3315 7.5 15V5C7.5 4.66848 7.6317 4.35054 7.86612 4.11612C8.10054 3.8817 8.41848 3.75 8.75 3.75H21.25C21.5815 3.75 21.8995 3.8817 22.1339 4.11612C22.3683 4.35054 22.5 4.66848 22.5 5V15C22.5 15.3315 22.3683 15.6495 22.1339 15.8839C21.8995 16.1183 21.5815 16.25 21.25 16.25H17.5L15 18.75Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15 7.5V10"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15 13.75V13.7625"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_20_149">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </Link>
      </div>
    </>
  );
}
