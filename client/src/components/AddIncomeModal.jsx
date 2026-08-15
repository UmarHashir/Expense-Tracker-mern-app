import Modal from "react-modal";
import IncomeForm from "./IncomeForm";

Modal.setAppElement("#root");

const AddIncomeModal = ({
  isOpen,
  onClose,
}) => {

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}

      className="
        bg-white
        dark:bg-gray-900
        w-full
        max-w-xl
        mx-auto
        my-6
        max-h-[90vh]
        overflow-y-auto
        rounded-2xl
        p-6
        outline-none
        shadow-2xl
      "

      overlayClassName="
        fixed
        inset-0
        bg-black/60
        backdrop-blur-sm
        z-50
        flex
        items-start
        justify-center
        overflow-y-auto
        p-4
        sm:p-6
      "
    >

      {/* Header */}

      <div
        className="
          flex
          justify-between
          items-center
          mb-6
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-gray-900
            dark:text-white
          "
        >
          Income
        </h2>

        <button
          type="button"
          onClick={onClose}
          className="
            w-9
            h-9
            flex
            items-center
            justify-center
            rounded-full
            text-gray-500
            hover:bg-gray-100
            dark:text-gray-400
            dark:hover:bg-gray-800
            transition
          "
        >
          ✕
        </button>

      </div>


      {/* Form */}

      <IncomeForm
        onClose={onClose}
      />

    </Modal>
  );
};

export default AddIncomeModal;