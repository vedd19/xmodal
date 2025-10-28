import React from 'react'

export const Modal = ({ isModal, onClose, setOnClose, children }) => {

    if (!isModal) return null;

    return (
        <div className="modal" style={{ width: 500, height: 500 }}>{children}</div>
    )
}
