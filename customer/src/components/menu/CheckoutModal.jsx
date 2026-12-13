import Modal from '../ui/Modal.jsx';
import CheckoutForm from './CheckoutForm.jsx';

export default function CheckoutModal({ isOpen, item, onClose, onBack }) {
  return (
    <Modal
      isOpen={isOpen}
      titleId={`checkout-title-${item.id}`}
      size="lg"
      onClose={onClose}
    >
      <CheckoutForm
        item={item}
        titleId={`checkout-title-${item.id}`}
        onClose={onClose}
        onBack={onBack}
      />
    </Modal>
  );
}
