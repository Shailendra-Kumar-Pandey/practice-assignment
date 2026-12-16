import Footer from "@/component/Footer";
import Header from "@/component/Header";

export default function DashboardLayout ({ children, }:Readonly<{children: React.ReactNode}>) {
    return (
      <div>
        <div>
          <Header/>
        </div>
        <main>

        {children}
        </main>
        <div>
          <Footer/>
        </div>
    </div>

    )
}