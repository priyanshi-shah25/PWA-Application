"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import {en} from "./lang/en"
import {he} from "./lang/he"
import {hi} from "./lang/hi"
import {ru} from "./lang/ru"
import {ka} from "./lang/ka"
import {ar} from "./lang/ar"

export const defaultNS = "translation";

const resources = {
  en: { translation: en },
  he: { translation: he },
  hi: { translation: hi },
  ru: { translation: ru },
  ka: { translation: ka },
  ar: { translation: ar },
} as const
i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  defaultNS,
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
