import Modal from '../ui/Modal.jsx';
import CheckoutForm from './CheckoutForm.jsx';

export default function CheckoutModal({ isOpen, item, formattedPrice, onClose, onBack }) {
  return (
    <Modal
      isOpen={isOpen}
      titleId={`checkout-title-${item.id}`}
      size="lg"
      onClose={onClose}
    >
      <CheckoutForm
        item={item}
        formattedPrice={formattedPrice}
        onClose={onClose}
        onBack={onBack}
      />
    </Modal>
  );
}
