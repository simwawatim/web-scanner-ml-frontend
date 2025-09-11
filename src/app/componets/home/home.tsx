import HeaderComp from "../header/header"
import SidenavComp from "../sidenav/sidenav"
import VulnerabilityScannerUI from "../home/comp"
const HomeComp = () =>{

    return (
        <>
            <div className="flex flex-col h-screen">
                <HeaderComp />

                <div className="flex flex-1 overflow-hidden">
                    <aside className="w-64 overflow-y-auto">
                        <SidenavComp />
                    </aside>
                    <main className="flex-1 p-6 overflow-y-auto">
                        <VulnerabilityScannerUI/>
                    </main>
                </div>
            </div>
        </>
    )
}

export default HomeComp