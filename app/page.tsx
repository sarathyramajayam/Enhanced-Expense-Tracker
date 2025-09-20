"use client"

import type React from "react"
import { useState, useEffect, useMemo, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Trash2,
  Plus,
  Search,
  ArrowUpDown,
  PieChart,
  Receipt,
  BarChart3,
  TrendingUp,
  Calendar,
  Settings,
  Edit,
  X,
  LogOut,
  Download,
  type User,
  Eye,
  EyeOff,
} from "lucide-react"

interface Expense {
  id: string
  date: string
  description: string
  amount: number
  category: string
  subcategory: string
  userId: string
}

interface CategoryData {
  [category: string]: string[]
}

// Removed duplicate User interface definition
// interface User {
//   id: string
//   email: string
//   name: string
//   createdAt: string
// }

const defaultCategoriesWithSubcategories: CategoryData = {
  "Food & Dining": ["Restaurant", "Groceries", "Fast Food", "Coffee & Tea", "Alcohol", "Other Food"],
  Transportation: ["Fuel", "Public Transport", "Taxi/Uber", "Parking", "Vehicle Maintenance", "Other Transport"],
  Entertainment: ["Movies", "Games", "Sports", "Music", "Books", "Streaming", "Other Entertainment"],
  Shopping: ["Clothing", "Electronics", "Home & Garden", "Personal Care", "Gifts", "Other Shopping"],
  "Bills & Utilities": ["Electricity", "Water", "Internet", "Phone", "Gas", "Insurance", "Other Bills"],
  Healthcare: ["Doctor", "Pharmacy", "Dental", "Hospital", "Health Insurance", "Other Healthcare"],
  Education: ["Tuition", "Books", "Courses", "Training", "Supplies", "Other Education"],
  Travel: ["Flights", "Hotels", "Car Rental", "Activities", "Food & Dining", "Other Travel"],
  "Personal Care": ["Haircut", "Spa", "Gym", "Cosmetics", "Clothing", "Other Personal"],
  "Home & Family": ["Rent/Mortgage", "Groceries", "Utilities", "Childcare", "Pet Care", "Other Home"],
  Investment: ["Stocks", "Mutual Funds", "Real Estate", "Crypto", "Savings", "Other Investment"],
  "Gifts & Donations": ["Birthday Gifts", "Charity", "Religious", "Wedding", "Holiday", "Other Gifts"],
  Other: ["Miscellaneous", "Emergency", "Unexpected", "Other"],
}

const categoryIcons: Record<string, string> = {
  "Food & Dining": "🍔",
  Transportation: "🚗",
  Entertainment: "🎬",
  Shopping: "🛍️",
  "Bills & Utilities": "💡",
  Healthcare: "⚕️",
  Education: "🎓",
  Travel: "✈️",
  "Personal Care": "💅",
  "Home & Family": "🏠",
  Investment: "📈",
  "Gifts & Donations": "🎁",
  Other: "❓",
}

function AuthScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isLogin) {
        // Login logic
        const users = JSON.parse(localStorage.getItem("expense-users") || "[]")
        const user = users.find((u: User) => u.email === email)

        if (!user) {
          alert("User not found. Please register first.")
          setLoading(false)
          return
        }

        // In a real app, you'd verify password hash
        const userPasswords = JSON.parse(localStorage.getItem("expense-passwords") || "{}")
        if (userPasswords[user.id] !== password) {
          alert("Invalid password")
          setLoading(false)
          return
        }

        localStorage.setItem("current-user", JSON.stringify(user))
        onLogin(user)
      } else {
        // Register logic
        const users = JSON.parse(localStorage.getItem("expense-users") || "[]")
        const existingUser = users.find((u: User) => u.email === email)

        if (existingUser) {
          alert("User already exists. Please login instead.")
          setLoading(false)
          return
        }

        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
          createdAt: new Date().toISOString(),
        }

        users.push(newUser)
        localStorage.setItem("expense-users", JSON.stringify(users))

        // Store password (in real app, this would be hashed)
        const userPasswords = JSON.parse(localStorage.getItem("expense-passwords") || "{}")
        userPasswords[newUser.id] = password
        localStorage.setItem("expense-passwords", JSON.stringify(userPasswords))

        localStorage.setItem("current-user", JSON.stringify(newUser))
        onLogin(newUser)
      }
    } catch (error) {
      alert("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <Receipt className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {isLogin ? "Welcome Back" : "Create Account"}
          </CardTitle>
          <CardDescription className="text-gray-600">
            {isLogin ? "Sign in to your expense tracker" : "Start tracking your expenses today"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium"
              disabled={loading}
            >
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <Button
                variant="link"
                className="p-0 ml-1 h-auto font-medium text-blue-600 hover:text-blue-700"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Sign up" : "Sign in"}
              </Button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function EnhancedExpenseTracker() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const [expenses, setExpenses] = useState<Expense[]>([])
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [subcategory, setSubcategory] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const [categoriesWithSubcategories, setCategoriesWithSubcategories] = useState<CategoryData>(
    defaultCategoriesWithSubcategories,
  )
  const [showCategoryManager, setShowCategoryManager] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [newSubcategoryName, setNewSubcategoryName] = useState("")
  const [selectedCategoryForSubcategory, setSelectedCategoryForSubcategory] = useState("")
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editingSubcategory, setEditingSubcategory] = useState<{ category: string; subcategory: string } | null>(null)

  // Filter and search states
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterSubcategory, setFilterSubcategory] = useState("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [sortBy, setSortBy] = useState<"date" | "amount" | "description">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const categories = Object.keys(categoriesWithSubcategories)

  useEffect(() => {
    const savedUser = localStorage.getItem("current-user")
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!currentUser) return

    const savedExpenses = localStorage.getItem(`enhanced-expenses-${currentUser.id}`)
    if (savedExpenses) {
      const parsed = JSON.parse(savedExpenses)
      const migratedExpenses = parsed.map((expense: any) => ({
        ...expense,
        subcategory: expense.subcategory || "Other",
        userId: expense.userId || currentUser.id,
      }))
      setExpenses(migratedExpenses)
    }

    const savedCategories = localStorage.getItem(`expense-categories-${currentUser.id}`)
    if (savedCategories) {
      setCategoriesWithSubcategories(JSON.parse(savedCategories))
    }
  }, [currentUser])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`enhanced-expenses-${currentUser.id}`, JSON.stringify(expenses))
    }
  }, [expenses, currentUser])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`expense-categories-${currentUser.id}`, JSON.stringify(categoriesWithSubcategories))
    }
  }, [categoriesWithSubcategories, currentUser])

  useEffect(() => {
    if (category && !categoriesWithSubcategories[category]?.includes(subcategory)) {
      setSubcategory("")
    }
  }, [category, subcategory, categoriesWithSubcategories])

  useEffect(() => {
    if (
      filterCategory === "all" ||
      (filterCategory !== "all" && !categoriesWithSubcategories[filterCategory]?.includes(filterSubcategory))
    ) {
      setFilterSubcategory("all")
    }
  }, [filterCategory, filterSubcategory, categoriesWithSubcategories])

  useEffect(() => {
    const handleResizeObserverError = (e: ErrorEvent) => {
      if (e.message === "ResizeObserver loop completed with undelivered notifications.") {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
    }

    window.addEventListener("error", handleResizeObserverError)

    return () => {
      window.removeEventListener("error", handleResizeObserverError)
    }
  }, [])

  const filteredAndSortedExpenses = useMemo(() => {
    const filtered = expenses.filter((expense) => {
      const matchesSearch =
        expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = filterCategory === "all" || expense.category === filterCategory
      const matchesSubcategory = filterSubcategory === "all" || expense.subcategory === filterSubcategory
      const matchesDateFrom = !dateFrom || expense.date >= dateFrom
      const matchesDateTo = !dateTo || expense.date <= dateTo

      return matchesSearch && matchesCategory && matchesSubcategory && matchesDateFrom && matchesDateTo
    })

    return filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortBy) {
        case "amount":
          aValue = a.amount
          bValue = b.amount
          break
        case "description":
          aValue = a.description.toLowerCase()
          bValue = b.description.toLowerCase()
          break
        default:
          aValue = a.date
          bValue = b.date
      }

      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })
  }, [expenses, searchTerm, filterCategory, filterSubcategory, dateFrom, dateTo, sortBy, sortOrder])

  const totalExpenses = filteredAndSortedExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalAllExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const dashboardData = useMemo(() => {
    if (expenses.length === 0) {
      return {
        categoryTotals: [],
        subcategoryTotals: [],
        monthlyData: [],
        categoryCount: {},
        totalCategories: 0,
        avgPerCategory: 0,
      }
    }

    const categoryTotals: Record<string, number> = {}
    const subcategoryTotals: Record<string, number> = {}
    const monthlyData: Record<string, number> = {}
    const categoryCount: Record<string, number> = {}

    expenses.forEach((expense) => {
      // Category totals
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount
      categoryCount[expense.category] = (categoryCount[expense.category] || 0) + 1

      const subcategoryKey = `${expense.category} > ${expense.subcategory}`
      subcategoryTotals[subcategoryKey] = (subcategoryTotals[subcategoryKey] || 0) + expense.amount

      // Monthly data
      const monthKey = new Date(expense.date).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + expense.amount
    })

    const sortedCategories = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)
    const sortedSubcategories = Object.entries(subcategoryTotals).sort(([, a], [, b]) => b - a)

    const recentMonths = Object.entries(monthlyData)
      .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
      .slice(-6)

    const result = {
      categoryTotals: sortedCategories,
      subcategoryTotals: sortedSubcategories,
      monthlyData: recentMonths,
      categoryCount,
      totalCategories: Object.keys(categoryTotals).length,
      avgPerCategory: sortedCategories.length > 0 ? totalAllExpenses / sortedCategories.length : 0,
    }

    return result
  }, [expenses, totalAllExpenses])

  const toggleSort = useCallback(
    (field: "date" | "amount" | "description") => {
      if (sortBy === field) {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
      } else {
        setSortBy(field)
        setSortOrder("desc")
      }
    },
    [sortBy, sortOrder],
  )

  const availableSubcategories = useMemo(() => {
    return filterCategory === "all" ? [] : categoriesWithSubcategories[filterCategory] || []
  }, [filterCategory, categoriesWithSubcategories])

  const handleLogout = () => {
    localStorage.removeItem("current-user")
    setCurrentUser(null)
    setExpenses([])
  }

  const exportExpenses = (format: "csv" | "json") => {
    if (expenses.length === 0) {
      alert("No expenses to export")
      return
    }

    if (format === "csv") {
      const headers = ["Date", "Description", "Amount (₹)", "Category", "Subcategory"]
      const csvContent = [
        headers.join(","),
        ...expenses.map((expense) =>
          [expense.date, `"${expense.description}"`, expense.amount, expense.category, expense.subcategory].join(","),
        ),
      ].join("\n")

      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`
      a.click()
      window.URL.revokeObjectURL(url)
    } else {
      const jsonContent = JSON.stringify(expenses, null, 2)
      const blob = new Blob([jsonContent], { type: "application/json" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `expenses-${new Date().toISOString().split("T")[0]}.json`
      a.click()
      window.URL.revokeObjectURL(url)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Receipt className="w-8 h-8 text-white" />
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return <AuthScreen onLogin={setCurrentUser} />
  }

  const addCategory = () => {
    if (!newCategoryName.trim()) {
      alert("Please enter a category name")
      return
    }

    if (categoriesWithSubcategories[newCategoryName.trim()]) {
      alert("Category already exists")
      return
    }

    setCategoriesWithSubcategories((prev) => ({
      ...prev,
      [newCategoryName.trim()]: [],
    }))
    setNewCategoryName("")
  }

  const deleteCategory = (categoryToDelete: string) => {
    if (
      confirm(`Are you sure you want to delete "${categoryToDelete}" category? This will affect existing expenses.`)
    ) {
      setCategoriesWithSubcategories((prev) => {
        const updated = { ...prev }
        delete updated[categoryToDelete]
        return updated
      })
    }
  }

  const addSubcategory = () => {
    if (!selectedCategoryForSubcategory || !newSubcategoryName.trim()) {
      alert("Please select a category and enter a subcategory name")
      return
    }

    if (categoriesWithSubcategories[selectedCategoryForSubcategory]?.includes(newSubcategoryName.trim())) {
      alert("Subcategory already exists in this category")
      return
    }

    setCategoriesWithSubcategories((prev) => ({
      ...prev,
      [selectedCategoryForSubcategory]: [...(prev[selectedCategoryForSubcategory] || []), newSubcategoryName.trim()],
    }))
    setNewSubcategoryName("")
    setSelectedCategoryForSubcategory("")
  }

  const deleteSubcategory = (category: string, subcategoryToDelete: string) => {
    if (confirm(`Are you sure you want to delete "${subcategoryToDelete}" from "${category}"?`)) {
      setCategoriesWithSubcategories((prev) => ({
        ...prev,
        [category]: prev[category].filter((sub) => sub !== subcategoryToDelete),
      }))
    }
  }

  const editCategory = (oldName: string, newName: string) => {
    if (!newName.trim() || newName === oldName) {
      setEditingCategory(null)
      return
    }

    if (categoriesWithSubcategories[newName.trim()]) {
      alert("Category name already exists")
      return
    }

    setCategoriesWithSubcategories((prev) => {
      const updated = { ...prev }
      updated[newName.trim()] = updated[oldName]
      delete updated[oldName]
      return updated
    })
    setEditingCategory(null)
  }

  const editSubcategory = (category: string, oldName: string, newName: string) => {
    if (!newName.trim() || newName === oldName) {
      setEditingSubcategory(null)
      return
    }

    if (categoriesWithSubcategories[category]?.includes(newName.trim())) {
      alert("Subcategory name already exists in this category")
      return
    }

    setCategoriesWithSubcategories((prev) => ({
      ...prev,
      [category]: prev[category].map((sub) => (sub === oldName ? newName.trim() : sub)),
    }))
    setEditingSubcategory(null)
  }

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault()

    if (!description.trim() || !amount.trim() || !category || !subcategory) {
      alert("Please fill in all required fields including subcategory")
      return
    }

    const numAmount = Number.parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) {
      alert("Please enter a valid positive amount")
      return
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      date: selectedDate,
      description: description.trim(),
      amount: numAmount,
      category,
      subcategory,
      userId: currentUser.id, // Added userId to expense
    }

    setExpenses((prev) => [...prev, newExpense])
    setDescription("")
    setAmount("")
    setCategory("")
    setSubcategory("")
    setSelectedDate(new Date().toISOString().split("T")[0])
  }

  const deleteExpense = (id: string) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      setExpenses((prev) => prev.filter((expense) => expense.id !== id))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Expense Tracker
            </h1>
            <p className="text-gray-600 mt-1">Welcome back, {currentUser.name}!</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => exportExpenses("csv")}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
            <Button
              onClick={() => exportExpenses("json")}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="expenses" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4 sm:mb-6 h-12 sm:h-auto">
            <TabsTrigger value="expenses" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Receipt className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline">Expense Management</span>
              <span className="xs:hidden">Expenses</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
              Categories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="expenses" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                <Card className="animate-slide-up card-hover border-2 border-gradient-to-r from-primary/20 to-accent/20">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-t-lg p-4 sm:p-6">
                    <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                      <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-primary to-accent shadow-md">
                        <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      Add New Expense
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">Enter your expense details below</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                    <form onSubmit={addExpense} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="description" className="block text-sm font-medium mb-2">
                            Description *
                          </label>
                          <Input
                            id="description"
                            type="text"
                            placeholder="Enter expense description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            className="h-12 text-base"
                          />
                        </div>
                        <div>
                          <label htmlFor="amount" className="block text-sm font-medium mb-2">
                            Amount (₹) *
                          </label>
                          <Input
                            id="amount"
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                            className="h-12 text-base"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="category" className="block text-sm font-medium mb-2">
                            Category *
                          </label>
                          <Select value={category} onValueChange={setCategory} required>
                            <SelectTrigger className="h-12 text-base">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((cat) => (
                                <SelectItem key={cat} value={cat} className="text-base py-3">
                                  <span className="flex items-center gap-2">
                                    <span>{categoryIcons[cat] || "📝"}</span>
                                    {cat}
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label htmlFor="subcategory" className="block text-sm font-medium mb-2">
                            Subcategory *
                          </label>
                          <Select value={subcategory} onValueChange={setSubcategory} required disabled={!category}>
                            <SelectTrigger className="h-12 text-base">
                              <SelectValue placeholder={category ? "Select subcategory" : "Select category first"} />
                            </SelectTrigger>
                            <SelectContent>
                              {category &&
                                categoriesWithSubcategories[category]?.map((subcat) => (
                                  <SelectItem key={subcat} value={subcat} className="text-base py-3">
                                    {subcat}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label htmlFor="date" className="block text-sm font-medium mb-2">
                            Date
                          </label>
                          <Input
                            id="date"
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="h-12 text-base"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full sm:w-auto btn-interactive btn-primary-gradient text-white font-semibold py-3 px-6 text-base sm:text-lg h-12 sm:h-auto min-h-[48px]"
                      >
                        <Plus className="h-5 w-5 mr-2" />
                        Add Expense
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <Card className="card-hover border border-secondary/20">
                  <CardHeader className="bg-gradient-to-r from-secondary/5 to-primary/5 rounded-t-lg p-4 sm:p-6">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                      <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-secondary to-primary shadow-md">
                        <PieChart className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      Top Categories
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">Based on filtered results</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                    {dashboardData.categoryTotals.length > 0 ? (
                      <div className="space-y-2 sm:space-y-3">
                        {dashboardData.categoryTotals.slice(0, 5).map(([category, total], index) => (
                          <div
                            key={category}
                            className="flex items-center justify-between p-2 sm:p-3 rounded-lg bg-gradient-to-r from-muted/50 to-transparent hover:from-primary/5 hover:to-accent/5 transition-all duration-200 animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                              <span className="text-lg sm:text-2xl">{categoryIcons[category] || "📝"}</span>
                              <span className="text-xs sm:text-sm font-medium truncate">{category}</span>
                            </div>
                            <Badge
                              variant="secondary"
                              className="bg-gradient-to-r from-primary/10 to-accent/10 text-primary font-semibold text-xs shrink-0"
                            >
                              ₹{total.toFixed(2)}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-xs sm:text-sm text-center py-4">No data to display</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="animate-bounce-in card-hover glow-effect bg-gradient-to-br from-card to-primary/5">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-t-lg p-4 sm:p-6">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                      <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-primary to-accent shadow-md">
                        <Search className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      Filters & Search
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4 sm:pt-6 p-4 sm:p-6">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="search" className="block text-sm font-medium mb-2">
                          Search Description
                        </label>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="search"
                            type="text"
                            placeholder="Search expenses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 h-12 text-base"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="filter-category" className="block text-sm font-medium mb-2">
                          Filter by Category
                        </label>
                        <Select value={filterCategory} onValueChange={setFilterCategory}>
                          <SelectTrigger className="h-12 text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all" className="text-base py-3">
                              All Categories
                            </SelectItem>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat} className="text-base py-3">
                                <span className="flex items-center gap-2">
                                  <span>{categoryIcons[cat] || "📝"}</span>
                                  {cat}
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label htmlFor="filter-subcategory" className="block text-sm font-medium mb-2">
                          Filter by Subcategory
                        </label>
                        <Select
                          value={filterSubcategory}
                          onValueChange={setFilterSubcategory}
                          disabled={filterCategory === "all"}
                        >
                          <SelectTrigger className="h-12 text-base">
                            <SelectValue
                              placeholder={filterCategory === "all" ? "Select category first" : "All subcategories"}
                            />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all" className="text-base py-3">
                              All Subcategories
                            </SelectItem>
                            {availableSubcategories.map((subcat) => (
                              <SelectItem key={subcat} value={subcat} className="text-base py-3">
                                {subcat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Date Range</label>
                        <div className="space-y-2 sm:space-y-0 sm:flex sm:gap-2">
                          <Input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            placeholder="From"
                            className="h-12 text-base"
                          />
                          <Input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            placeholder="To"
                            className="h-12 text-base"
                          />
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchTerm("")
                        setFilterCategory("all")
                        setFilterSubcategory("all")
                        setDateFrom("")
                        setDateTo("")
                      }}
                      className="w-full sm:w-auto btn-interactive hover:bg-gradient-to-r hover:from-accent/10 hover:to-secondary/10 border-accent/30 h-12 text-base min-h-[48px]"
                    >
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card className="animate-fade-in card-hover border border-primary/20">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-t-lg p-4 sm:p-6">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="flex items-center gap-2 text-lg sm:text-xl">
                    <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-primary to-secondary shadow-md">
                      <Receipt className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    Expense History
                  </span>
                  <Badge
                    variant="outline"
                    className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/30 text-xs sm:text-sm w-fit"
                  >
                    {filteredAndSortedExpenses.length} of {expenses.length} expenses
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {filteredAndSortedExpenses.length === 0
                    ? "No expenses match your current filters"
                    : `Showing ${filteredAndSortedExpenses.length} expense${filteredAndSortedExpenses.length !== 1 ? "s" : ""}`}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 sm:pt-6 p-0 sm:p-6">
                {filteredAndSortedExpenses.length === 0 ? (
                  <div className="text-center py-8 sm:py-12 text-muted-foreground px-4 sm:px-0">
                    <div className="p-3 sm:p-4 rounded-full bg-gradient-to-br from-muted to-muted/50 w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                      <Receipt className="h-8 w-8 sm:h-12 sm:w-12 opacity-50" />
                    </div>
                    <p className="text-base sm:text-lg font-medium mb-2">No expenses to display</p>
                    <p className="text-xs sm:text-sm">
                      {expenses.length === 0
                        ? "Add your first expense using the form above"
                        : "Try adjusting your filters to see more results"}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <div className="min-w-[700px] sm:min-w-0">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-b border-border/50">
                            <TableHead className="w-24 sm:w-auto">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleSort("date")}
                                className="h-auto p-1 sm:p-2 font-semibold btn-interactive hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 text-xs sm:text-sm min-h-[48px]"
                              >
                                Date
                                <ArrowUpDown className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </TableHead>
                            <TableHead className="min-w-[120px] sm:min-w-0">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleSort("description")}
                                className="h-auto p-1 sm:p-2 font-semibold btn-interactive hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 text-xs sm:text-sm min-h-[48px]"
                              >
                                Description
                                <ArrowUpDown className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </TableHead>
                            <TableHead className="w-32 sm:w-auto">Category</TableHead>
                            <TableHead className="w-28 sm:w-auto">Subcategory</TableHead>
                            <TableHead className="text-right w-20 sm:w-auto">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleSort("amount")}
                                className="h-auto p-1 sm:p-2 font-semibold btn-interactive hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 text-xs sm:text-sm min-h-[48px]"
                              >
                                Amount
                                <ArrowUpDown className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </TableHead>
                            <TableHead className="w-16">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredAndSortedExpenses.map((expense, index) => (
                            <TableRow
                              key={expense.id}
                              className="animate-fade-in hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 transition-all duration-200 border-b border-border/30"
                              style={{ animationDelay: `${index * 50}ms` }}
                            >
                              <TableCell className="font-medium text-xs sm:text-sm py-3 sm:py-4">
                                {new Date(expense.date).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                })}
                              </TableCell>
                              <TableCell className="max-w-[120px] sm:max-w-xs truncate font-medium text-xs sm:text-sm py-3 sm:py-4">
                                {expense.description}
                              </TableCell>
                              <TableCell className="py-3 sm:py-4">
                                <Badge
                                  variant="outline"
                                  className="text-[10px] sm:text-xs bg-gradient-to-r from-muted to-muted/50 border-primary/20 hover:from-primary/10 hover:to-accent/10 transition-all duration-200 px-1 sm:px-2"
                                >
                                  <span className="mr-1">{categoryIcons[expense.category] || "📝"}</span>
                                  <span className="hidden sm:inline">{expense.category}</span>
                                </Badge>
                              </TableCell>
                              <TableCell className="py-3 sm:py-4">
                                <Badge
                                  variant="secondary"
                                  className="text-[10px] sm:text-xs bg-gradient-to-r from-accent/10 to-secondary/10 border-accent/20 px-1 sm:px-2"
                                >
                                  {expense.subcategory}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right font-mono font-bold text-sm sm:text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent py-3 sm:py-4">
                                ₹{expense.amount.toFixed(2)}
                              </TableCell>
                              <TableCell className="py-3 sm:py-4">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteExpense(expense.id)}
                                  className="btn-interactive text-destructive hover:text-destructive-foreground hover:bg-gradient-to-r hover:from-destructive hover:to-destructive/80 hover:shadow-lg p-2 min-h-[48px] min-w-[48px]"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Card className="card-hover glow-effect bg-gradient-to-br from-card to-primary/5">
                <CardContent className="pt-4 sm:pt-6 p-3 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground truncate">Active Categories</p>
                      <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {dashboardData.totalCategories}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-lg self-end sm:self-auto">
                      <PieChart className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover glow-effect bg-gradient-to-br from-card to-accent/5">
                <CardContent className="pt-4 sm:pt-6 p-3 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground truncate">Avg per Category</p>
                      <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                        ₹{dashboardData.avgPerCategory.toFixed(0)}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-accent to-accent/80 shadow-lg self-end sm:self-auto">
                      <TrendingUp className="h-4 w-4 sm:h-6 sm:w-6 text-accent-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover glow-effect bg-gradient-to-br from-card to-secondary/5">
                <CardContent className="pt-4 sm:pt-6 p-3 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground truncate">This Month</p>
                      <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                        ₹{dashboardData.monthlyData[dashboardData.monthlyData.length - 1]?.[1]?.toFixed(0) || "0"}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-secondary to-secondary/80 shadow-lg self-end sm:self-auto">
                      <Calendar className="h-4 w-4 sm:h-6 sm:w-6 text-secondary-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover glow-effect bg-gradient-to-br from-card to-primary/5">
                <CardContent className="pt-4 sm:pt-6 p-3 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground truncate">Daily Average</p>
                      <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        ₹
                        {expenses.length > 0
                          ? (
                              totalAllExpenses /
                              Math.max(
                                1,
                                Math.ceil(
                                  (Date.now() - new Date(expenses[0]?.date || Date.now()).getTime()) /
                                    (1000 * 60 * 60 * 24),
                                ),
                              )
                            ).toFixed(0)
                          : "0"}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg self-end sm:self-auto">
                      <BarChart3 className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <Card className="card-hover border border-primary/20">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-t-lg p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-primary to-accent shadow-md">
                      <PieChart className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    Category Breakdown
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">All-time spending by category</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                  {dashboardData.categoryTotals.length > 0 ? (
                    <div className="space-y-3 sm:space-y-4">
                      {dashboardData.categoryTotals.map(([category, total], index) => {
                        const percentage = (total / totalAllExpenses) * 100
                        return (
                          <div key={category} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <span className="text-base sm:text-lg">{categoryIcons[category]}</span>
                                <span className="text-xs sm:text-sm font-medium truncate">{category}</span>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-xs sm:text-sm font-bold">₹{total.toFixed(2)}</div>
                                <div className="text-[10px] sm:text-xs text-muted-foreground">
                                  {percentage.toFixed(1)}%
                                </div>
                              </div>
                            </div>
                            <Progress value={percentage} className="h-1.5 sm:h-2" />
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-6 sm:py-8 text-xs sm:text-sm">
                      No expenses to analyze
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="card-hover border border-accent/20">
                <CardHeader className="bg-gradient-to-r from-accent/5 to-secondary/5 rounded-t-lg p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-accent to-secondary shadow-md">
                      <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    Top Subcategories
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Highest spending subcategories</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                  {dashboardData.subcategoryTotals.length > 0 ? (
                    <div className="space-y-3 sm:space-3">
                      {dashboardData.subcategoryTotals.slice(0, 8).map(([subcategoryKey, total], index) => {
                        const percentage = (total / totalAllExpenses) * 100
                        const [category, subcategory] = subcategoryKey.split(" > ")
                        return (
                          <div key={subcategoryKey} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <span className="text-sm sm:text-base">{categoryIcons[category]}</span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs sm:text-sm font-medium truncate">{subcategory}</div>
                                  <div className="text-[10px] sm:text-xs text-muted-foreground truncate">
                                    {category}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-xs sm:text-sm font-bold">₹{total.toFixed(2)}</div>
                                <div className="text-[10px] sm:text-xs text-muted-foreground">
                                  {percentage.toFixed(1)}%
                                </div>
                              </div>
                            </div>
                            <Progress value={percentage} className="h-1.5 sm:h-2" />
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-6 sm:py-8 text-xs sm:text-sm">
                      No subcategory data available
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="card-hover border border-secondary/20">
              <CardHeader className="bg-gradient-to-r from-secondary/5 to-primary/5 rounded-t-lg p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-secondary to-primary shadow-md">
                    <Receipt className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  Category Insights
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Detailed analysis of your spending patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {dashboardData.categoryTotals.map(([category, total], index) => (
                    <Card key={category} className="border border-muted/50 hover:border-primary/30 transition-colors">
                      <CardContent className="pt-3 sm:pt-4 p-3 sm:p-4">
                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <span className="text-lg sm:text-2xl">{categoryIcons[category]}</span>
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-xs sm:text-sm truncate">{category}</h4>
                            <p className="text-[10px] sm:text-xs text-muted-foreground">
                              {dashboardData.categoryCount[category]} transaction
                              {dashboardData.categoryCount[category] !== 1 ? "s" : ""}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-1 sm:space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] sm:text-xs text-muted-foreground">Total</span>
                            <span className="font-bold text-xs sm:text-sm">₹{total.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] sm:text-xs text-muted-foreground">Avg per transaction</span>
                            <span className="font-medium text-xs sm:text-sm">
                              ₹{(total / dashboardData.categoryCount[category]).toFixed(2)}
                            </span>
                          </div>
                          <Progress value={(total / totalAllExpenses) * 100} className="h-1" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Add New Category */}
              <Card className="card-hover border border-primary/20">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-t-lg p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-primary to-accent shadow-md">
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    Add New Category
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Create a new expense category</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="new-category" className="block text-sm font-medium mb-2">
                        Category Name
                      </label>
                      <Input
                        id="new-category"
                        type="text"
                        placeholder="Enter category name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="h-12 text-base"
                      />
                    </div>
                    <Button
                      onClick={addCategory}
                      className="w-full btn-interactive btn-primary-gradient text-white font-semibold py-3 px-6 text-base h-12 min-h-[48px]"
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      Add Category
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Add New Subcategory */}
              <Card className="card-hover border border-accent/20">
                <CardHeader className="bg-gradient-to-r from-accent/5 to-secondary/5 rounded-t-lg p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-accent to-secondary shadow-md">
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    Add New Subcategory
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    Add a subcategory to an existing category
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="select-category" className="block text-sm font-medium mb-2">
                        Select Category
                      </label>
                      <Select value={selectedCategoryForSubcategory} onValueChange={setSelectedCategoryForSubcategory}>
                        <SelectTrigger className="h-12 text-base">
                          <SelectValue placeholder="Choose a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat} className="text-base py-3">
                              <span className="flex items-center gap-2">
                                <span>{categoryIcons[cat] || "📝"}</span>
                                {cat}
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label htmlFor="new-subcategory" className="block text-sm font-medium mb-2">
                        Subcategory Name
                      </label>
                      <Input
                        id="new-subcategory"
                        type="text"
                        placeholder="Enter subcategory name"
                        value={newSubcategoryName}
                        onChange={(e) => setNewSubcategoryName(e.target.value)}
                        className="h-12 text-base"
                      />
                    </div>
                    <Button
                      onClick={addSubcategory}
                      disabled={!selectedCategoryForSubcategory}
                      className="w-full btn-interactive btn-accent-gradient text-white font-semibold py-3 px-6 text-base h-12 min-h-[48px]"
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      Add Subcategory
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Manage Existing Categories */}
            <Card className="card-hover border border-secondary/20">
              <CardHeader className="bg-gradient-to-r from-secondary/5 to-primary/5 rounded-t-lg p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-br from-secondary to-primary shadow-md">
                    <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  Manage Categories & Subcategories
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Edit or delete existing categories and subcategories
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                <div className="space-y-6">
                  {categories.map((cat) => (
                    <div key={cat} className="border border-muted/50 rounded-lg p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{categoryIcons[cat] || "📝"}</span>
                          {editingCategory === cat ? (
                            <Input
                              type="text"
                              defaultValue={cat}
                              onBlur={(e) => editCategory(cat, e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  editCategory(cat, e.currentTarget.value)
                                } else if (e.key === "Escape") {
                                  setEditingCategory(null)
                                }
                              }}
                              className="h-10 text-base"
                              autoFocus
                            />
                          ) : (
                            <h3 className="text-lg font-semibold">{cat}</h3>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingCategory(editingCategory === cat ? null : cat)}
                            className="btn-interactive hover:bg-primary/10 p-2 min-h-[40px] min-w-[40px]"
                          >
                            {editingCategory === cat ? <X className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteCategory(cat)}
                            className="btn-interactive text-destructive hover:text-destructive-foreground hover:bg-destructive/10 p-2 min-h-[40px] min-w-[40px]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="pl-8 space-y-2">
                        <h4 className="text-sm font-medium text-muted-foreground">Subcategories:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {categoriesWithSubcategories[cat]?.map((subcat) => (
                            <div key={subcat} className="flex items-center justify-between bg-muted/30 rounded-md p-2">
                              {editingSubcategory?.category === cat && editingSubcategory?.subcategory === subcat ? (
                                <Input
                                  type="text"
                                  defaultValue={subcat}
                                  onBlur={(e) => editSubcategory(cat, subcat, e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      editSubcategory(cat, subcat, e.currentTarget.value)
                                    } else if (e.key === "Escape") {
                                      setEditingSubcategory(null)
                                    }
                                  }}
                                  className="h-8 text-sm flex-1 mr-2"
                                  autoFocus
                                />
                              ) : (
                                <span className="text-sm flex-1">{subcat}</span>
                              )}
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    setEditingSubcategory(
                                      editingSubcategory?.category === cat && editingSubcategory?.subcategory === subcat
                                        ? null
                                        : { category: cat, subcategory: subcat },
                                    )
                                  }
                                  className="btn-interactive hover:bg-primary/10 p-1 h-8 w-8"
                                >
                                  {editingSubcategory?.category === cat &&
                                  editingSubcategory?.subcategory === subcat ? (
                                    <X className="h-3 w-3" />
                                  ) : (
                                    <Edit className="h-3 w-3" />
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteSubcategory(cat, subcat)}
                                  className="btn-interactive text-destructive hover:text-destructive-foreground hover:bg-destructive/10 p-1 h-8 w-8"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                        {(!categoriesWithSubcategories[cat] || categoriesWithSubcategories[cat].length === 0) && (
                          <p className="text-xs text-muted-foreground italic">No subcategories yet</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
