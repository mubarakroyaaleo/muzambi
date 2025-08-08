'use client'
import Link from "next/link"
import { useState } from "react"

export default function BtnOption() {
    const [isToggled, setToggled] = useState(false)
    const handleToggle = () => setToggled(!isToggled)
    return (
        <>
            <div className="btn-option" onClick={handleToggle}>
                <i className="far fa-ellipsis-h" />
                <div className={isToggled? "option_popup show" : " option_popup"}>
                    <Link href="#">Delete</Link>
                    <Link href="#">Edit</Link>
                </div>
            </div>
        </>
    )
}
