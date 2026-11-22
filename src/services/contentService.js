/**
 * CONTENT SERVICE
 * ─────────────────────────────────────────────────────────────────────────────
 * Components read dynamic content (news, gallery, testimonials) through these
 * functions instead of importing the data files directly. Today they return
 * the local data; later swap the body for a Firebase / Supabase / REST call
 * and keep the same return shape — nothing else changes.
 */
import { events } from '../data/eventsData'
import { galleryItems } from '../data/galleryData'
import { testimonials } from '../data/testimonialsData'

export const getEvents = () => events
export const getGallery = () => galleryItems
export const getTestimonials = () => testimonials
