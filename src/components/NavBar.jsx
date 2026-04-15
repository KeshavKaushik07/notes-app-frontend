import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Login from './Login';

const NavBar = React.memo(({ Element }) => {
    const [isLogin,setIsLogin] = useState(false);
    const Api = "http://localhost:8080/Notes/api/";
    return (
        <>
            {/* Added h-screen and overflow-hidden to lock the main window */}
            { isLogin ? <div className="drawer lg:drawer-open h-screen overflow-hidden">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                
                {/* Added h-full and overflow-hidden here to contain the content area */}
                <div className="drawer-content flex flex-col h-full overflow-hidden">
                    {/* Navbar */}
                    {/* Note: I'm keeping your 'fixed' class, but adding a specific height to ensure the margin below matches */}
                    <nav className="navbar w-full bg-gray-300 fixed top-0 z-999 h-16">
                        <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
                        </label>
                        <div className="px-4 font-bold text-2xl cursor-pointer"><NavLink to={"/"}>Save Point</NavLink></div>
                    </nav>

                    {/* Page content area */}
                    {/* mt-16 accounts for the fixed navbar height */}
                    <main className="flex-1 mt-16 overflow-hidden bg-base-100 flex flex-col">
                        {/* THIS DIV IS THE ONLY ONE THAT SCROLLS */}
                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex justify-center items-center">
                            <Element />
                        </div>
                    </main>
                </div>

                <div className="drawer-side z-999 h-full">
                    <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                    <div className="flex h-full flex-col items-start justify-center bg-base-200 is-drawer-close:w-fit is-drawer-open:w-64 sm:max-w-fit">
                        {/* Sidebar content here */}
                        <ul className="menu w-full grow pt-16 lg:pt-4"> 
                            <li>
                                <NavLink to={"/"}>
                                <button className=" flex is-drawer-close:flex-col justify-center items-center is-drawer-open:gap-3" >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                   <span className="">Home</span>
                                </button>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to={"/settings"}>
                                <button className="flex is-drawer-close:flex-col justify-center items-center is-drawer-open:gap-3" >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>
                                    <span className="">Settings</span>
                                </button></NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div> : <>
            <Login setIsLogin={setIsLogin} Api={Api}/>
            </>}
        </>
    )
})

export default NavBar