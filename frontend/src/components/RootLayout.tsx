import { Outlet } from "react-router";

export default function RootLayout(){
    return(
        <section className="relative min-h-screen overflow-hidden bg-black text-white">

            {/* Main background panel */}
            <div className="
                absolute
                h-[100%]
                w-[100%]
                overflow-hidden
                bg-black/70
            ">

                {/* top right */}
                <div className="
                absolute
                -right-150
                -top-90
                h-[700px]
                w-[1000px]
                rounded-full
                bg-gradient-to-br
                from-purple-200/20
                via-violet-100/10
                to-transparent
                blur-[200px]
                " />
                {/* bottom left */}
                <div className="
                absolute
                -left-150
                -bottom-80
                h-[700px]
                w-[1000px]
                rounded-full
                bg-gradient-to-br
                from-purple-200/20
                via-blue-100/10
                to-transparent
                blur-[200px]
                " />

            </div>

            {/* Content */}
            <div className="relative">
                <div className="container">
                 <Outlet />
                </div>
            </div>

        </section>
    )
}