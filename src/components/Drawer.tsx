import React, { useState } from 'react';
import { Transition } from '@headlessui/react';
import { AiOutlineClose } from 'react-icons/ai';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen}>
      <div className="fixed inset-0 z-50 flex">
        <Transition.Child
          enter="transition-opacity ease-linear duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-linear duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-30" aria-hidden="true" />
        </Transition.Child>
        <Transition.Child
          enter="transition ease-in-out duration-300 transform"
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="transition ease-in-out duration-300 transform"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full"
        >
          <div className="relative flex flex-col w-80 max-w-full h-full p-6 bg-white shadow-xl overflow-y-auto">
            <button
              aria-label="Close drawer"
              className="absolute top-4 right-4 text-xl"
              onClick={onClose}
            >
              <AiOutlineClose />
            </button>
            {children}
          </div>
        </Transition.Child>
      </div>
    </Transition>
  );
};

export default Drawer;
