import type { Location, LocationInput, LocationUpdate } from "./types"

// Calculate derived values
export function calculateLocationMetrics(location: Partial<Location>) {
  // THIS IS THE CORE CALCULATION: (Fuel Cons x Diesel Price) / 32
  const fuel_cost = ((location.fuel_cons || 0) * (location.diesel_price || 0)) / 32

  // Total Cost calculation: TLS Opn + Drivers/Hauler + Fuel Cost (Calculated)
  const total_cost = (location.tls_opn || 0) + (location.drivers_hauler || 0) + fuel_cost + (location.ta_inc || 0) // Added T.A.& Inc

  // Cost per LKG calculation: Total Cost (Calculated) / LKGTC
  const cost_per_lkg = (location.lkgtc || 0) > 0 ? total_cost / (location.lkgtc || 1) : 0

  // Efficiency Score remains the same: LKGTC / Cost per LKG
  const efficiency_score = cost_per_lkg > 0 ? (location.lkgtc || 0) / cost_per_lkg : 0

  return {
    fuel_cost,
    total_cost,
    cost_per_lkg,
    efficiency_score,
  }
}

export class LocationService {
  private static STORAGE_KEY = "tls_locations_data"

  // Default sample data based on your spreadsheet
  private static getDefaultLocations(): Location[] {
    return [
      {
        id: 1,
        name: "DIRECT MILLSITE",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: "CROSSING VITO",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 3,
        name: "BATO",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 4,
        name: "ESCALANTE",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 5,
        name: "SAN JOSE",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 6,
        name: "PALAU",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 7,
        name: "BAGAWINES",
        region: "NORTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 8,
        name: "CANIBUNGAN",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 9,
        name: "MANAPLA",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 10,
        name: "SAN ISIDRO",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 11,
        name: "SARAVIA",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 12,
        name: "MURCIA",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 13,
        name: "MA-AO",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 14,
        name: "LA CASTELLANA",
        region: "SOUTH",
        barangay_fee: 0,
        rental_rate: 0,
        tls_opn: 0,
        drivers_hauler: 0,
        fuel_cons: 0,
        diesel_price: 0,
        fuel_cost: 0,
        ta_inc: 0,
        lkgtc: 0,
        total_cost: 0,
        cost_per_lkg: 0,
        efficiency_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ]
  }

  private static loadFromStorage(): Location[] {
    if (typeof window === "undefined") return this.getDefaultLocations()

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (error) {
      console.warn("Failed to load from localStorage:", error)
    }
    return this.getDefaultLocations()
  }

  private static saveToStorage(locations: Location[]): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(locations))
    } catch (error) {
      console.warn("Failed to save to localStorage:", error)
    }
  }

  static getAllLocations(): Location[] {
    const locations = this.loadFromStorage()
    return locations.sort((a, b) => b.efficiency_score - a.efficiency_score)
  }

  static getLocationById(id: number): Location | null {
    const locations = this.loadFromStorage()
    return locations.find((loc) => loc.id === id) || null
  }

  static createLocation(data: LocationInput): Location {
    const locations = this.loadFromStorage()
    const metrics = calculateLocationMetrics(data)

    const newLocation: Location = {
      id: Math.max(0, ...locations.map((l) => l.id)) + 1,
      name: data.name,
      region: data.region,
      barangay_fee: data.barangay_fee || 0,
      rental_rate: data.rental_rate || 0,
      tls_opn: data.tls_opn || 0,
      drivers_hauler: data.drivers_hauler || 0,
      fuel_cons: data.fuel_cons || 0,
      diesel_price: data.diesel_price || 0,
      fuel_cost: metrics.fuel_cost,
      ta_inc: data.ta_inc || 0,
      lkgtc: data.lkgtc || 0,
      total_cost: metrics.total_cost,
      cost_per_lkg: metrics.cost_per_lkg,
      efficiency_score: metrics.efficiency_score,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    locations.push(newLocation)
    this.saveToStorage(locations)
    return newLocation
  }

  static updateLocation(data: LocationUpdate): Location {
    const locations = this.loadFromStorage()
    const existingIndex = locations.findIndex((loc) => loc.id === data.id)

    if (existingIndex === -1) {
      throw new Error("Location not found")
    }

    const existing = locations[existingIndex]
    const updated = { ...existing, ...data }
    const metrics = calculateLocationMetrics(updated)

    const updatedLocation: Location = {
      ...updated,
      fuel_cost: metrics.fuel_cost,
      total_cost: metrics.total_cost,
      cost_per_lkg: metrics.cost_per_lkg,
      efficiency_score: metrics.efficiency_score,
      updated_at: new Date().toISOString(),
    }

    locations[existingIndex] = updatedLocation
    this.saveToStorage(locations)
    return updatedLocation
  }

  static deleteLocation(id: number): boolean {
    const locations = this.loadFromStorage()
    const index = locations.findIndex((loc) => loc.id === id)

    if (index === -1) return false

    locations.splice(index, 1)
    this.saveToStorage(locations)
    return true
  }

  static getRankings(): Location[] {
    const locations = this.loadFromStorage()
    return locations.filter((loc) => loc.lkgtc > 0).sort((a, b) => b.efficiency_score - a.efficiency_score)
  }

  static getStatistics() {
    const locations = this.loadFromStorage()
    const validLocations = locations.filter((loc) => loc.lkgtc > 0)

    if (validLocations.length === 0) {
      return {
        total_locations: 0,
        avg_efficiency: 0,
        total_capacity: 0,
        max_efficiency: 0,
        min_efficiency: 0,
        best_location: "N/A",
      }
    }

    const totalLocations = validLocations.length
    const avgEfficiency = validLocations.reduce((sum, loc) => sum + loc.efficiency_score, 0) / totalLocations
    const totalCapacity = validLocations.reduce((sum, loc) => sum + loc.lkgtc, 0)
    const maxEfficiency = Math.max(...validLocations.map((loc) => loc.efficiency_score))
    const minEfficiency = Math.min(...validLocations.map((loc) => loc.efficiency_score))
    const bestLocation = validLocations.sort((a, b) => b.efficiency_score - a.efficiency_score)[0]?.name || "N/A"

    return {
      total_locations: totalLocations,
      avg_efficiency: avgEfficiency,
      total_capacity: totalCapacity,
      max_efficiency: maxEfficiency,
      min_efficiency: minEfficiency,
      best_location: bestLocation,
    }
  }

  static recalculateAllMetrics(): void {
    const locations = this.loadFromStorage()

    const updatedLocations = locations.map((location) => {
      const metrics = calculateLocationMetrics(location)
      return {
        ...location,
        fuel_cost: metrics.fuel_cost,
        total_cost: metrics.total_cost,
        cost_per_lkg: metrics.cost_per_lkg,
        efficiency_score: metrics.efficiency_score,
        updated_at: new Date().toISOString(),
      }
    })

    this.saveToStorage(updatedLocations)
  }

  static clearAllData(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.STORAGE_KEY)
    }
  }

  static exportToCSV(): string {
    const locations = this.getRankings()
    const headers = [
      "Rank",
      "Location",
      "Region",
      "Barangay Fee",
      "Rental Rate",
      "TLS Opn",
      "Drivers/Hauler",
      "Fuel Cons",
      "Diesel Price",
      "Fuel Cost",
      "T A & Inc",
      "LKGTC",
      "Total Cost",
      "Cost per LKG",
      "Efficiency Score",
    ]

    const csvContent = [
      headers.join(","),
      ...locations.map((location, index) =>
        [
          index + 1,
          `"${location.name}"`,
          location.region,
          location.barangay_fee,
          location.rental_rate,
          location.tls_opn,
          location.drivers_hauler,
          location.fuel_cons,
          location.diesel_price,
          location.fuel_cost,
          location.ta_inc,
          location.lkgtc,
          location.total_cost,
          location.cost_per_lkg,
          location.efficiency_score,
        ].join(","),
      ),
    ].join("\n")

    return csvContent
  }
}
