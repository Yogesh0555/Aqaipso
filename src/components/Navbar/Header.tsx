import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import {
  Car,
  Database,
  Fuel,
  Phone,
  Truck,
  Radar,
  FileSpreadsheet,
  Video,
  MapPin,
  Play,
  Box,
  Menu,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  FaTools,
  FaShoppingBag,
  FaUtensils,
  FaBus,
  FaTruck,
  FaSnowflake,
  FaBlog,
  FaGraduationCap,
  FaNewspaper,
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background font-inter">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
        <div className="flex items-center justify-center">
      <svg
        width="200"
        height="80"
        xmlns="http://www.w3.org/2000/svg"
        className="cursor-pointer"
      >
        {/* Ellipse */}
        <ellipse
          cx="98"
          cy="40"
          rx="80"
          ry="26"
          fill="white"
          stroke="blue"
          strokeWidth="1"
        />

        {/* Text */}
        <text
          x="50%"
          y="50%"
          fontSize="28"
          fontWeight="bold"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="black"
        >
          Aquipso
        </text>
      </svg>
    </div>

            <nav className="hidden md:flex p-30 items-center space-x-10">
              <NavigationMenu >
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-subheading">Products</NavigationMenuTrigger>
                     <NavigationMenuContent  className=" w-full left-1/2 -ml-[50vw]"> 

                      <div className="container mx-auto p-8">
                        <h3 className="mb-6 text-xs font-subheading tracking-wider text-muted-foreground uppercase">
                          PRODUCTS
                        </h3>
                        
                        <div className=" grid gap-8 md:grid-cols-3">
                          {/* Column 1 - Left */}
                          <div className="space-y-6">
                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <MapPin className="h-6 w-6 text-green-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Fleet Management System
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      One stop solution for all your fleet management needs and streamlined logistics operations
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>

                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Truck className="h-6 w-6 text-blue-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Transport Management System
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      Drive operational efficiency using Transporter Management System
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>

                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                    <Box className="h-6 w-6 text-orange-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Transport ERP
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      Explore the power of Cloud based digitalization and reduce costs
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>
                          </div>

                          {/* Column 2 - Middle */}
                          <div className="space-y-6">
                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <Database className="h-6 w-6 text-yellow-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Data Integration
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      Scale systems with modular API integrations and connect with industry leading OEMs
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>

                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Car className="h-6 w-6 text-blue-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Realtime Visibility & Control Tower
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      An end to end Vehicle Telematics tool designed to offer Realtime visibility at scale
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>

                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <Play className="h-6 w-6 text-green-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Video Telematics
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      Harness the power of AI and IoT to drive safety and visibility into your Fleet Operations
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>
                          </div>

                          {/* Column 3 - Right */}
                          <div className="space-y-6">
                            <NavigationMenuLink asChild>
                              <a
                                href="#"
                                className="block select-none rounded-md p-4 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                <div className="flex gap-4">
                                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Fuel className="h-6 w-6 text-blue-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-lg font-subheading">
                                      Fuel Management System
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                                      Scale systems with modular API integrations and connect with industry leading OEMs
                                    </p>
                                  </div>
                                </div>
                              </a>
                            </NavigationMenuLink>
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-subheading">Solutions</NavigationMenuTrigger>
                    <NavigationMenuContent className="w-screen left-1/2 -ml-[50vw]">
                      <div className="container mx-auto p-8">
                        <h3 className="mb-4 text-xs font-subheading tracking-wider text-muted-foreground">
                          SOLUTIONS
                        </h3>

                        <div className="grid gap-8 md:grid-cols-3">
                          <div className="md:col-span-2">
                            <h3 className="mb-4 text-xs font-subheading tracking-wider text-muted-foreground">
                              BY INDUSTRY
                            </h3>
                            <ul className="grid gap-6 sm:grid-cols-2">
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaTools className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Construction
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Monitor key KPIs and reduce unwanted
                                      detentions & deviations
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaShoppingBag className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      E-commerce Logistics
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Monitor OTIFs, enhance runtime efficiency,
                                      streamline fulfillment operations
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaUtensils className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Food & Beverages
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      One stop solution for diversified business
                                      needs with product quality
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaBus className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Passenger Transit
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Realtime GPS alerts, route optimisations,
                                      driver feedback & more
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaTruck className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Transportation & Logistics
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Fleet optimisations, EPODs, service
                                      reminders and reduced TATs
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaSnowflake className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Cold Chain Industries
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Leverage IoT sensors for temperature
                                      tracking and critical deliveries
                                    </p>
                                  </div>
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="rounded-md border p-4 bg-muted/30">
                            <h4 className="mb-2 text-xs font-subheading tracking-wider text-muted-foreground">
                              BLOG
                            </h4>
                            <div className="space-y-2">
                              <div className="aspect-[16/9] w-full rounded-md bg-muted" />
                              <a
                                href="#"
                                className="block text-sm font-subheading leading-snug hover:underline"
                              >
                                Automate Vehicle Maintenance to Reduce Fleet
                                Expenses
                              </a>
                              <a
                                href="#"
                                className="text-sm text-primary hover:underline font-medium"
                              >
                                Know more →
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-subheading">Resources</NavigationMenuTrigger>
                    <NavigationMenuContent className="w-screen left-1/2 -ml-[50vw]">
                      <div className="container mx-auto p-8">
                        <div className="grid gap-8 md:grid-cols-3">
                          <div>
                            <h3 className="mb-4 text-xs font-subheading tracking-wider text-muted-foreground">
                              RESOURCES
                            </h3>
                            <ul className="space-y-3">
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaBlog className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Blog
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Latest blogs and logistics insights
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaGraduationCap className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Fleetx Academy
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Grow your career with logistics training
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaNewspaper className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      News
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Company news and product updates
                                    </p>
                                  </div>
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="md:col-span-2 grid gap-8 md:grid-cols-2">
                            <div className="rounded-md border p-4 bg-muted/30">
                              <h4 className="mb-2 text-xs font-subheading tracking-wider text-muted-foreground">
                                BLOG
                              </h4>
                              <div className="space-y-2">
                                <div className="aspect-[16/9] w-full rounded-md bg-muted" />
                                <a
                                  href="#"
                                  className="block text-sm font-subheading leading-snug hover:underline"
                                >
                                  Automate Vehicle Maintenance to Reduce Fleet
                                  Expenses
                                </a>
                                <a
                                  href="#"
                                  className="text-sm text-primary hover:underline font-medium"
                                >
                                  Know more →
                                </a>
                              </div>
                            </div>
                            <div className="rounded-md border p-4 bg-muted/30">
                              <h4 className="mb-2 text-xs font-subheading tracking-wider text-muted-foreground">
                                BLOG
                              </h4>
                              <div className="space-y-2">
                                <div className="aspect-[16/9] w-full rounded-md bg-muted" />
                                <a
                                  href="#"
                                  className="block text-sm font-subheading leading-snug hover:underline"
                                >
                                  Role of AIS 140 GPS Tracking in the Indian
                                  Transport Sector
                                </a>
                                <a
                                  href="#"
                                  className="text-sm text-primary hover:underline font-medium"
                                >
                                  Know more →
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
               <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-subheading">Company</NavigationMenuTrigger>
                    <NavigationMenuContent className="w-screen left-1/2 -ml-[50vw]">
                      <div className="container mx-auto p-8">
                        <div className="grid gap-8 md:grid-cols-3">
                          <div>
                            <h3 className="mb-4 text-xs font-subheading tracking-wider text-muted-foreground">
                              Company
                            </h3>
                            <ul className="space-y-3">
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaBlog className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Blog
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Latest blogs and logistics insights
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaGraduationCap className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      Fleetx Academy
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Grow your career with logistics training
                                    </p>
                                  </div>
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="flex gap-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground"
                                >
                                  <FaNewspaper className="h-5 w-5 text-primary mt-1" />
                                  <div>
                                    <div className="text-sm font-subheading">
                                      News
                                    </div>
                                    <p className="text-sm text-muted-foreground font-body">
                                      Company news and product updates
                                    </p>
                                  </div>
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="md:col-span-2 grid gap-8 md:grid-cols-2">
                            <div className="rounded-md border p-4 bg-muted/30">
                              <h4 className="mb-2 text-xs font-subheading tracking-wider text-muted-foreground">
                                BLOG
                              </h4>
                              <div className="space-y-2">
                                <div className="aspect-[16/9] w-full rounded-md bg-muted" />
                                <a
                                  href="#"
                                  className="block text-sm font-subheading leading-snug hover:underline"
                                >
                                  Automate Vehicle Maintenance to Reduce Fleet
                                  Expenses
                                </a>
                                <a
                                  href="#"
                                  className="text-sm text-primary hover:underline font-medium"
                                >
                                  Know more →
                                </a>
                              </div>
                            </div>
                            <div className="rounded-md border p-4 bg-muted/30">
                              <h4 className="mb-2 text-xs font-subheading tracking-wider text-muted-foreground">
                                BLOG
                              </h4>
                              <div className="space-y-2">
                                <div className="aspect-[16/9] w-full rounded-md bg-muted" />
                                <a
                                  href="#"
                                  className="block text-sm font-subheading leading-snug hover:underline"
                                >
                                  Role of AIS 140 GPS Tracking in the Indian
                                  Transport Sector
                                </a>
                                <a
                                  href="#"
                                  className="text-sm text-primary hover:underline font-medium"
                                >
                                  Know more →
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                    </NavigationMenuList>
              </NavigationMenu>
            </nav>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            {/* Contact */}
            <a href="#"   className="flex items-center text-blue-600 font-subheading text-xl px-1 py-1 rounded-md 
             hover:bg-blue-50 transition-colors duration-200">
              <Phone className="w-5 h-5 mr-2" />
              Contact
            </a>

            {/* Log in */}
        <a
  href="#"
  className="flex items-center text-blue-600 font-subheading text-xl px-2 py-1 rounded-md 
             hover:bg-blue-50 transition-colors duration-200"
>
  Log in 
  <span className="ml-1">→ ]</span>
</a>


            {/* Schedule a demo */}
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-subheading px-4 py-2 rounded-md shadow">
              Schedule a demo
            </button>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button aria-label="Open menu" className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-2">
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent hover:text-accent-foreground">Products</a>
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent hover:text-accent-foreground">Solutions</a>
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent hover:text-accent-foreground">Resources</a>
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent hover:text-accent-foreground">Company</a>
                  <div className="h-px bg-border my-3" />
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium text-blue-600 hover:bg-blue-50">Contact</a>
                  <a href="#" className="block rounded-md px-3 py-2 text-base font-medium text-blue-600 hover:bg-blue-50">Log in</a>
                  <div className="pt-2 px-3">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-subheading">Schedule a demo</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
