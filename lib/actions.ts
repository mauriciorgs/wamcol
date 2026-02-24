"use server"

import { redirect } from "next/navigation"
import { verifyLogin, createSession, destroySession } from "./auth"
import {
  updateHeroContent,
  createService,
  updateService,
  deleteService as deleteServiceData,
  createEquipment,
  updateEquipment,
  deleteEquipment as deleteEquipmentData,
  createProject,
  updateProject,
  deleteProject as deleteProjectData,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial as deleteTestimonialData,
  markContactAsRead as markContactReadData,
  deleteContactSubmission as deleteContactData,
  createContactSubmission,
} from "./data"
import type {
  HeroContent,
  Service,
  EquipmentRental,
  Project,
  Testimonial,
  ContactSubmission,
} from "./types"

// Auth actions
export async function loginAction(formData: FormData): Promise<{ error?: string }> {
  const password = formData.get("password") as string
  const valid = await verifyLogin(password)

  if (!valid) {
    return { error: "Invalid password" }
  }

  await createSession()
  redirect("/admin")
}

export async function logoutAction(): Promise<void> {
  await destroySession()
  redirect("/admin/login")
}

// Contact form (public)
export async function submitContactForm(formData: FormData): Promise<void> {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const phone = (formData.get("phone") as string) || ""
  const company = (formData.get("company") as string) || ""
  const serviceInterest = (formData.get("serviceInterest") as string) || ""
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    throw new Error("Required fields missing")
  }

  const submission: ContactSubmission = {
    id: `contact-${Date.now()}`,
    name,
    email,
    phone,
    company,
    serviceInterest,
    message,
    createdAt: new Date().toISOString(),
    read: false,
  }

  await createContactSubmission(submission)
}

// Hero actions
export async function updateHeroAction(data: HeroContent): Promise<void> {
  await updateHeroContent(data)
}

// Service actions
export async function createServiceAction(data: Service): Promise<void> {
  await createService(data)
}

export async function updateServiceAction(data: Service): Promise<void> {
  await updateService(data)
}

export async function deleteServiceAction(id: string): Promise<void> {
  await deleteServiceData(id)
}

// Equipment actions
export async function createEquipmentAction(data: EquipmentRental): Promise<void> {
  await createEquipment(data)
}

export async function updateEquipmentAction(data: EquipmentRental): Promise<void> {
  await updateEquipment(data)
}

export async function deleteEquipmentAction(id: string): Promise<void> {
  await deleteEquipmentData(id)
}

// Project actions
export async function createProjectAction(data: Project): Promise<void> {
  await createProject(data)
}

export async function updateProjectAction(data: Project): Promise<void> {
  await updateProject(data)
}

export async function deleteProjectAction(id: string): Promise<void> {
  await deleteProjectData(id)
}

// Testimonial actions
export async function createTestimonialAction(data: Testimonial): Promise<void> {
  await createTestimonial(data)
}

export async function updateTestimonialAction(data: Testimonial): Promise<void> {
  await updateTestimonial(data)
}

export async function deleteTestimonialAction(id: string): Promise<void> {
  await deleteTestimonialData(id)
}

// Contact management actions
export async function markContactAsReadAction(id: string): Promise<void> {
  await markContactReadData(id)
}

export async function deleteContactAction(id: string): Promise<void> {
  await deleteContactData(id)
}
