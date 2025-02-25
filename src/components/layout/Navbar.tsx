
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

const Navbar = () => {
  return (
    <nav className="border-b px-4 py-3 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">MC-02 App</h1>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
