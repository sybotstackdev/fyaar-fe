'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import {
  Users,
  Tag,
  MessageSquare,
  Flame,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  Clock,
  Star,
  Eye,
  Heart
} from 'lucide-react'
import { bookService } from '@/app/services'
import { dashboardService } from '@/app/services/dashboardService'
import Loader from '@/app/components/Common/Loader'

const Page = () => {
  const [details, setDetails] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getProjectDetails = async () => {
    try {
      const res = await dashboardService.getProjectDetails()
      setDetails(res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getProjectDetails()
  }, [])
  // Fake data for dashboard tiles
  const statsData = [
    {
      title: "Total Users",
      value: "2,847",
      change: "+12.5%",
      changeType: "positive",
      icon: <Users className="w-6 h-6" />,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
      textColor: "text-indigo-600"
    },
    {
      title: "Active Genres",
      value: "156",
      change: "+8.2%",
      changeType: "positive",
      icon: <Tag className="w-6 h-6" />,
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      title: "Narratives",
      value: "892",
      change: "+15.3%",
      changeType: "positive",
      icon: <MessageSquare className="w-6 h-6" />,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600"
    },
    {
      title: "Spice Levels",
      value: "24",
      change: "-2.1%",
      changeType: "negative",
      icon: <Flame className="w-6 h-6" />,
      color: "bg-orange-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600"
    }
  ]

  const recentActivity = [
    {
      id: 1,
      action: "New genre created",
      item: "Romance",
      time: "2 minutes ago",
      icon: <Tag className="w-4 h-4" />,
      color: "text-indigo-600"
    },
    {
      id: 2,
      action: "Narrative updated",
      item: "Adventure Story",
      time: "15 minutes ago",
      icon: <MessageSquare className="w-4 h-4" />,
      color: "text-purple-600"
    },
    {
      id: 3,
      action: "Spice level modified",
      item: "High Intensity",
      time: "1 hour ago",
      icon: <Flame className="w-4 h-4" />,
      color: "text-orange-600"
    },
    {
      id: 4,
      action: "User registered",
      item: "john.doe@example.com",
      time: "2 hours ago",
      icon: <Users className="w-4 h-4" />,
      color: "text-green-600"
    }
  ]

  const quickStats = [
    {
      title: "Today's Views",
      value: "12,847",
      icon: <Eye className="w-5 h-5" />,
      color: "text-indigo-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Total Likes",
      value: "8,234",
      icon: <Heart className="w-5 h-5" />,
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      title: "Avg. Rating",
      value: "4.8",
      icon: <Star className="w-5 h-5" />,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      title: "Active Sessions",
      value: "342",
      icon: <Activity className="w-5 h-5" />,
      color: "text-green-600",
      bgColor: "bg-green-50"
    }
  ]

  if (isLoading == true) return <div className='w-full flex justify-center'><Loader /></div>
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your content.</p>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {details.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-600">{stat?.title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{stat?.value}</p>
          </div>
        ))}
      </div>


    </div>
  )
}

export default Page