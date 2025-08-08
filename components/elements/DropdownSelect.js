'use client'
import React, { useEffect, useRef, useState } from 'react'

const Dropdown = () => {
    const [dropdownState, setDropdownState] = useState({
        isActive: false,
        isHovered: false,
        selectedOption: "Recently Created"
    })

    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleMouseEnter = () => {
            setDropdownState(prevState => ({
                ...prevState,
                isHovered: true
            }))
        }

        const handleMouseLeave = () => {
            setDropdownState(prevState => ({
                ...prevState,
                isHovered: false
            }))
        }

        if (dropdownRef.current) {
            dropdownRef.current.addEventListener('mouseenter', handleMouseEnter)
            dropdownRef.current.addEventListener('mouseleave', handleMouseLeave)
        }

        return () => {
            if (dropdownRef.current) {
                dropdownRef.current.removeEventListener('mouseenter', handleMouseEnter)
                dropdownRef.current.removeEventListener('mouseleave', handleMouseLeave)
            }
        }
    }, [])

    return React.createElement('div', {
        ref: dropdownRef,
        className: 'dropdown'
    }, [
        React.createElement('button', {
            key: 'button',
            onClick: () => setDropdownState(prevState => ({
                ...prevState,
                isActive: !prevState.isActive
            })),
            className: 'btn-selector nolink'
        }, dropdownState.selectedOption),
        React.createElement('ul', {
            key: 'ul',
            style: { display: dropdownState.isActive || dropdownState.isHovered ? 'block' : 'none' }
        }, [
            React.createElement('li', {
                key: 'Recently Listed',
                onClick: () => setDropdownState({
                    isActive: false,
                    isHovered: false,
                    selectedOption: 'Recently Listed'
                })
            }, 'Recently Listed'),
            React.createElement('li', {
                key: 'Recently Created',
                onClick: () => setDropdownState({
                    isActive: false,
                    isHovered: false,
                    selectedOption: 'Recently Created'
                })
            }, 'Recently Created'),
            // Add other options here
        ])
    ])
}

export default Dropdown;



