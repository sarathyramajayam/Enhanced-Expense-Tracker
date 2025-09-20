class ExpenseTracker {
  constructor() {
    this.expenses = this.loadExpenses()
    this.form = document.getElementById("expense-form")
    this.tbody = document.getElementById("expenses-tbody")
    this.totalAmount = document.getElementById("total-amount")
    this.noExpenses = document.getElementById("no-expenses")
    this.table = document.getElementById("expenses-table")

    this.init()
  }

  init() {
    this.form.addEventListener("submit", (e) => this.handleSubmit(e))
    this.renderExpenses()
    this.updateTotal()
  }

  handleSubmit(e) {
    e.preventDefault()

    const formData = new FormData(this.form)
    const description = formData.get("description").trim()
    const amount = Number.parseFloat(formData.get("amount"))

    if (!description || !amount || amount <= 0) {
      alert("Please enter a valid description and amount.")
      return
    }

    const expense = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      description: description,
      amount: amount,
    }

    this.addExpense(expense)
    this.form.reset()
    document.getElementById("description").focus()
  }

  addExpense(expense) {
    this.expenses.unshift(expense) // Add to beginning for newest first
    this.saveExpenses()
    this.renderExpenses()
    this.updateTotal()
  }

  deleteExpense(id) {
    if (confirm("Are you sure you want to delete this expense?")) {
      this.expenses = this.expenses.filter((expense) => expense.id !== id)
      this.saveExpenses()
      this.renderExpenses()
      this.updateTotal()
    }
  }

  renderExpenses() {
    if (this.expenses.length === 0) {
      this.table.style.display = "none"
      this.noExpenses.style.display = "block"
      return
    }

    this.table.style.display = "table"
    this.noExpenses.style.display = "none"

    this.tbody.innerHTML = this.expenses
      .map(
        (expense) => `
            <tr>
                <td>${expense.date}</td>
                <td>${this.escapeHtml(expense.description)}</td>
                <td>$${expense.amount.toFixed(2)}</td>
                <td>
                    <button 
                        class="delete-btn" 
                        onclick="expenseTracker.deleteExpense(${expense.id})"
                        aria-label="Delete expense"
                    >
                        Delete
                    </button>
                </td>
            </tr>
        `,
      )
      .join("")
  }

  updateTotal() {
    const total = this.expenses.reduce((sum, expense) => sum + expense.amount, 0)
    this.totalAmount.textContent = `$${total.toFixed(2)}`
  }

  saveExpenses() {
    try {
      localStorage.setItem("expenses", JSON.stringify(this.expenses))
    } catch (error) {
      console.error("Failed to save expenses to localStorage:", error)
    }
  }

  loadExpenses() {
    try {
      const stored = localStorage.getItem("expenses")
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Failed to load expenses from localStorage:", error)
      return []
    }
  }

  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }
}

// Initialize the expense tracker when the page loads
document.addEventListener("DOMContentLoaded", () => {
  window.expenseTracker = new ExpenseTracker()
})
