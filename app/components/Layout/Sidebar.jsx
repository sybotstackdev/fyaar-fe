"use client"
import { HomeIcon, Settings, ChevronDown, ChevronRight, LogOut, Tag, MessageSquare, Flame, MapPin, User2, Clipboard, FlagIcon, BookOpen, UploadCloud, Plus, List, User, Users, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useState, useEffect } from 'react' // Import useEffect
import { authService } from '../../services/authService'

const Sidebar = ({ children }) => {
   const [expandedItems, setExpandedItems] = useState(new Set())
   const [isMounted, setIsMounted] = useState(false) // State to prevent hydration errors
   const pathname = usePathname()
   const router = useRouter()

   const sidebarData = [
      {
         id: 1,
         name: "Home",
         link: "/dashboard/home",
         roles: ['admin'],
         icon: <HomeIcon className='w-5 h-5' />,
         children: []
      },
      {
         id: 11,
         name: "Users",
         link: "/dashboard/users",
         roles: ['admin'],
         icon: <Users className='w-5 h-5' />,
         children: []
      },
      {
         id: 12,
         name: "Reports",
         link: "/dashboard/report",
         roles: ['admin'],
         icon: <MessageCircle className='w-5 h-5' />,
         children: []
      },
      {
         id: 7,
         name: "Manage Books",
         link: "/dashboard/books",
         onActive: ["books", "upload", "generate"],
         roles: ['admin'],
         icon: <BookOpen className='w-5 h-5' />,
         children: [
            {
               id: 7.1,
               name: "View Books",
               link: "/dashboard/books/view",
               roles: ['admin'],
               icon: <BookOpen className='w-5 h-5' />
            },
            {
               id: 7.2,
               name: "Upload Book",
               link: "/dashboard/books/upload",
               roles: ['admin'],
               icon: <UploadCloud className='w-5 h-5' />,
            },
            {
               id: 7.3,
               name: "Generate Book",
               link: "/dashboard/books/generate",
               roles: ['admin'],
               icon: <UploadCloud className='w-5 h-5' />
            },
            {
               id: 7.4,
               name: "Batches",
               link: "/dashboard/books/batch",
               roles: ['admin'],
               icon: <List className='w-5 h-5' />
            }
         ]
      },
      {
         id: 8,
         name: "Categories",
         link: "/dashboard/category",
         onActive: ["categories", "create", "view"],
         roles: ['admin'],
         icon: <Tag className='w-5 h-5' />,
         children: [
            {
               id: 8.1,
               name: "View Categories",
               link: "/dashboard/category/view",
               roles: ['admin'],
               icon: <Tag className='w-5 h-5' />
            },
            {
               id: 8.2,
               name: "Create Category",
               link: "/dashboard/category/create",
               roles: ['admin'],
               icon: <Plus className='w-5 h-5' />,
            }
         ]
      },
      {
         id: 3,
         name: "Instructions",
         link: "/dashboard/instructions",
         roles: ['admin'],
         icon: <Clipboard className='w-5 h-5' />,
         children: []
      },
      {
         id: 2,
         name: "Settings",
         link: "/dashboard/settings/genres",
         onActive: ["genres", "narratives", "spice-levels", "locations"],
         roles: ['admin'],
         icon: <Settings className='w-5 h-5' />,
         children: [
            {
               id: 2.1,
               name: "Genres",
               link: "/dashboard/settings/genres",
               roles: ['admin'],
               icon: <Tag className='w-4 h-4' />
            },
            {
               id: 2.2,
               name: "Narratives",
               link: "/dashboard/settings/narratives",
               roles: ['admin'],
               icon: <MessageSquare className='w-4 h-4' />
            },
            {
               id: 2.3,
               name: "Spice Levels",
               link: "/dashboard/settings/spice-levels",
               roles: ['admin'],
               icon: <Flame className='w-4 h-4' />
            },
            {
               id: 2.4,
               name: "Locations",
               link: "/dashboard/settings/locations",
               roles: ['admin'],
               icon: <MapPin className='w-4 h-4' />
            },
            {
               id: 2.5,
               name: "Endings",
               link: "/dashboard/settings/endings",
               roles: ['admin'],
               icon: <FlagIcon className='w-4 h-4' />
            },
            {
               id: 2.6,
               name: "Tags",
               link: "/dashboard/settings/tags",
               roles: ['admin'],
               icon: <Tag className='w-4 h-4' />
            },
            {
               id: 2.6,
               name: "Variants",
               link: "/dashboard/settings/variants",
               roles: ['admin'],
               icon: <Tag className='w-4 h-4' />
            },
                  {
         id: 2.7,
         name: "Plots",
         link: "/dashboard/plots",
         roles: ['admin'],
         icon: <FlagIcon className='w-5 h-5' />,
         children: []
      },
      {
         id: 2.8,
         name: "Author",
         link: "/dashboard/author",
         roles: ['admin'],
         icon: <User2 className='w-5 h-5' />,
         children: []
      },
         ]
      },
      {
         id: 10,
         name: "Creater",
         link: "/dashboard/creater",
         roles: ['admin'],
         icon: <User className='w-5 h-5' />,
         children: []
      },
      {
         id: 9,
         name: "Support",
         link: "/dashboard/support",
         roles: ['admin'],
         icon: <MessageSquare className='w-5 h-5' />,
         children: []
      },
      {
         id: 6,
         name: "Logout",
         link: "/",
         roles: ['admin'],
         icon: <LogOut className='w-5 h-5' />,
         children: []
      },
   ]

   // Set mounted state after initial render
   useEffect(() => {
      setIsMounted(true)
   }, [])

   // Auto-expand parent if a child route is active
   useEffect(() => {
      if (isMounted) {
         let newExpanded = new Set(expandedItems)
         let parentIdToExpand = null

         sidebarData.forEach(item => {
            if (item.children && item.children.length > 0) {
               const isChildActive = item.children.some(child => pathname.startsWith(child.link))
               if (isChildActive) {
                  parentIdToExpand = item.id
               }
            }
         })

         if (parentIdToExpand && !expandedItems.has(parentIdToExpand)) {
            newExpanded.add(parentIdToExpand)
            setExpandedItems(newExpanded)
         }
      }
   }, [pathname, isMounted]) // Rerun when pathname or mounted status changes

   if (!isMounted) {
      return null // Return null on the server and initial client render to prevent mismatch
   }

   const toggleExpanded = (itemId) => {
      const newExpanded = new Set(expandedItems)
      if (newExpanded.has(itemId)) {
         newExpanded.delete(itemId)
      } else {
         newExpanded.add(itemId)
      }
      setExpandedItems(newExpanded)
   }

   const handleLogout = async () => {
      try {
         await authService.logout()
         document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
         router.push('/login')
      } catch (error) {
         console.error('Logout error:', error)
         document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
         router.push('/login')
      }
   }

   const isActiveRoute = (link) => {
      return pathname === link || pathname.startsWith(link + '/')
   }

   const isParentActive = (item) => {
      if (isActiveRoute(item.link)) return true
      if (item.children) {
         return item.children.some(child => isActiveRoute(child.link))
      }
      return false
   }

   const renderSidebarItem = (item, level = 0) => {
      const hasChildren = item.children && item.children.length > 0
      const isExpanded = expandedItems.has(item.id)
      const isActive = isActiveRoute(item.link)
      const isParentActiveState = isParentActive(item)
      const paddingLeft = level * 20

      // The problematic useEffect has been removed from here

      return (
         <li key={item.id} className='my-2'>
            <div className="relative">
               {hasChildren ? (
                  <button
                     onClick={() => toggleExpanded(item.id)}
                     className={`w-full flex items-center p-3 text-gray-700 rounded-lg transition-all duration-200 group ${level > 0 ? 'ml-2' : ''
                        } ${isParentActiveState
                           ? 'bg-indigo-100 text-indigo-700 border-l-4 border-indigo-600'
                           : 'hover:bg-indigo-50 hover:text-indigo-700'
                        }`}
                     style={{ paddingLeft: `${paddingLeft + 12}px` }}
                  >
                     <div className="flex items-center justify-between w-full">
                        <div className="flex items-center">
                           <div className={`${isParentActiveState
                              ? 'text-indigo-700'
                              : 'text-indigo-600 group-hover:text-indigo-700'
                              }`}>
                              {item.icon}
                           </div>
                           <span className="ms-3 font-medium text-sm">{item.name}</span>
                        </div>
                        <div className="transition-transform duration-200">
                           {isExpanded ? (
                              <ChevronDown className={`w-4 h-4 ${isParentActiveState
                                 ? 'text-indigo-600'
                                 : 'text-gray-500 group-hover:text-indigo-600'
                                 }`} />
                           ) : (
                              <ChevronRight className={`w-4 h-4 ${isParentActiveState
                                 ? 'text-indigo-600'
                                 : 'text-gray-500 group-hover:text-indigo-600'
                                 }`} />
                           )}
                        </div>
                     </div>
                  </button>
               ) : (
                  item.name === "Logout" ? (
                     <button
                        onClick={handleLogout}
                        className={`flex items-center cursor-pointer p-3 text-gray-700 rounded-lg transition-all duration-200 group w-full ${level > 0 ? 'ml-2' : ''
                           } hover:bg-red-50 hover:text-red-700`}
                        style={{ paddingLeft: `${paddingLeft + 12}px` }}
                     >
                        <div className="text-red-600 group-hover:text-red-700">
                           {item.icon}
                        </div>
                        <span className="ms-3 font-medium text-sm">{item.name}</span>
                     </button>
                  ) : (
                     <Link
                        href={item.link}
                        className={`flex items-center p-3 text-gray-700 rounded-lg transition-all duration-200 group ${level > 0 ? 'ml-2' : ''
                           } ${isActive
                              ? 'bg-indigo-100 text-indigo-700 border-l-4 border-indigo-600'
                              : 'hover:bg-indigo-50 hover:text-indigo-700'
                           }`}
                        style={{ paddingLeft: `${paddingLeft + 12}px` }}
                     >
                        <div className={`${isActive
                           ? 'text-indigo-700'
                           : 'text-indigo-600 group-hover:text-indigo-700'
                           }`}>
                           {item.icon}
                        </div>
                        <span className="ms-3 font-medium text-sm">{item.name}</span>
                     </Link>
                  )
               )}
            </div>

            {hasChildren && (
               <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                  <ul className="space-y-1 my-2 ml-4 border-l-2 border-indigo-100 pl-2">
                     {item.children.map((child) => {
                        const isChildActive = isActiveRoute(child.link)
                        return (
                           <li key={child.id} className="relative">
                              <Link
                                 href={child.link}
                                 className={`flex items-center p-2.5 text-gray-600 rounded-md transition-all duration-200 group ${isChildActive
                                    ? 'bg-indigo-50 text-indigo-700 border-l-2 border-indigo-500'
                                    : 'hover:bg-indigo-50 hover:text-indigo-700'
                                    }`}
                              >
                                 <div className={`${isChildActive
                                    ? 'text-indigo-600'
                                    : 'text-indigo-500 group-hover:text-indigo-600'
                                    }`}>
                                    {child.icon}
                                 </div>
                                 <span className="ms-3 font-medium text-sm">{child.name}</span>
                                 <div className={`absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-1 rounded-full transition-opacity duration-200 ${isChildActive
                                    ? 'bg-indigo-500 opacity-100'
                                    : 'bg-indigo-300 opacity-0 group-hover:opacity-100'
                                    }`}></div>
                              </Link>
                           </li>
                        )
                     })}
                  </ul>
               </div>
            )}
         </li>
      )
   }

   return (
      <div className="flex">
         <aside
            id="default-sidebar"
            className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0 bg-white border-r border-gray-200 shadow-lg"
            aria-label="Sidebar"
         >
            <div className="h-full px-4 py-6 overflow-y-auto">
               {/* Logo Section */}
               <div className="mb-8">
                  <Link
                     className='flex items-center p-3 text-gray-900 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 group'
                     href={"/dashboard/home"}
                  >
                     <h3 className='text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent'>
                        Fyaar
                     </h3>
                  </Link>
               </div>

               {/* Navigation Items */}
               <nav>
                  <ul className="space-y-1">
                     {sidebarData.map((item) => renderSidebarItem(item))}
                  </ul>
               </nav>

               {/* Bottom Section */}
               <div className="absolute bottom-6 left-4 right-4">
                  <div className="p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                     <div className="text-xs text-gray-600 mb-1">Version 1.0</div>
                     <div className="text-xs text-indigo-600 font-medium">Dashboard</div>
                  </div>
               </div>
            </div>
         </aside>

         <main className="flex-1 min-h-screen bg-white sm:ml-64">
            <div className="p-6">
               {children}
            </div>
         </main>
      </div>
   )
}

export default Sidebar
