import Button from '../Button/Button';
import Modal from '../Modal/Modal';

/**
 * ConfirmModal — a thin wrapper around <Modal /> for the "are you sure?"
 * pattern: a description, a safe Cancel, and a committed Confirm. Used for
 * every delete action (and the odd status change) across Products, Users,
 * and Tasks, so every destructive action in the app looks and behaves the
 * same way.
 */
export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isLoading = false,
  variant = 'danger',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose} disabled={isLoading}>
            {cancelLabel}
          </Button>
          <Button variant={variant} size="sm" loading={isLoading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {description}
    </Modal>
  );
}
