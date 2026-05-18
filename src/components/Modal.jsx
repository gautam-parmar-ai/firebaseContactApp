import { createPortal } from "react-dom";
import { AiOutlineCloseCircle } from "react-icons/ai";

const Modal = ({ onClose, isOpen, children }) => {
  return createPortal(
    <>
      {isOpen && (
        <>
          <div className=" grid place-items-center backdrop-blur h-screen w-screen absolute top-0 z-60">
            {" "}
            <div className="m-auto min-h-[200px] min-w-[80%] bg-white p-4 z-50 relative">
              <div className="flex justify-end">
                <AiOutlineCloseCircle
                  onClick={onClose}
                  className="text-2xl self-end"
                />
              </div>
              {children}
            </div>
          </div>

          <div
            onClick={onClose}
            className="backdrop-blur h-screen w-screen absolute top-0 z-50"
          />
        </>
      )}
    </>,
    document.getElementById("modal-root"),
  );
};

export default Modal;
