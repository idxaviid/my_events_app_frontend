import { Button } from "./Button";

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    description: string;
    confirmButtonText: string;
    cancelButtonText?: string;
    onConfirm: () => void;
    onClose: () => void;
}

export function ConfirmModal({
    isOpen,
    title,
    description,
    confirmButtonText,
    cancelButtonText = "Cancel",
    onConfirm,
    onClose,
}: ConfirmModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-xl border border-white/10 bg-[#140b2e]/90 shadow-2xl shadow-violet-500/10 backdrop-blur-xl"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-white/10 p-4">
                    <h2 className="text-lg font-semibold text-white">{title}</h2>
                </div>

                <div className="p-4">
                    <p className="mb-6 text-slate-300">{description}</p>
                    <div className="flex justify-end space-x-2">
                        <Button variant="secondary" onClick={onClose}>
                            {cancelButtonText}
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => {
                                onConfirm();
                                onClose();
                            }}
                        >
                            {confirmButtonText}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}