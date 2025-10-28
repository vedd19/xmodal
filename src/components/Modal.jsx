import React from 'react'

export const Modal = ({ isModal, onClose, children }) => {

    if (!isModal) return null;

    return (
        <div onClick={(e) => e.stopPropagation()} className="modal" style={{ width: 500, height: 500 }}>{children}</div>
    )
}
