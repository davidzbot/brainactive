import React, { useState, useEffect } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { getLang, setLang, getTheme, ThemeMode } from '@/utils/storage'
import { updateTheme } from '@/utils/theme'
import './index.scss'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  onLangChanged: () => void
}

const SUPPORT_EMAIL = 'pslehero@gmail.com'
const SUPPORT_WEBSITE = 'https://pslehero.org/'

const i18n = {
  en: {
    title: 'Settings',
    language: 'Language',
    appearance: 'Appearance',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSet: {
      system: 'Following system appearance',
      light: 'Switched to Light theme',
      dark: 'Switched to Dark theme'
    },
    productInfo: 'About',
    productSub: 'Singapore Primary 3 High Ability Thinking Skills',
    version: 'v1.7.0 · Reasoning Edition',
    support: 'Contact Support',
    website: 'Visit Website',
    emailCopied: 'Support email copied!',
    languageSet: 'Language set to English',
    websiteOpen: 'Opening website...'
  },
  zh: {
    title: '设置',
    language: '语言',
    appearance: '外观主题',
    themeSystem: '跟随系统',
    themeLight: '浅色',
    themeDark: '深色',
    themeSet: {
      system: '已设为跟随系统外观',
      light: '已切换至浅色主题',
      dark: '已切换至深色主题'
    },
    productInfo: '关于应用',
    productSub: '新加坡小学三年级高能力思维训练',
    version: 'v1.7.0 · 思维训练版',
    support: '联系支持',
    website: '访问官网',
    emailCopied: '支持邮箱已复制！',
    languageSet: '已切换至中文',
    websiteOpen: '正在打开官网…'
  }
}

export default function SettingsModal({ isOpen, onClose, onLangChanged }: SettingsModalProps) {
  const [currentLang, setCurrentLang] = useState<'en' | 'zh'>(() => (getLang() || 'en') as 'en' | 'zh')
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>(() => getTheme())
  const t = i18n[currentLang]

  useEffect(() => {
    if (isOpen) {
      setCurrentLang((getLang() || 'en') as 'en' | 'zh')
      setCurrentTheme(getTheme())
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleToggleLang = (lang: 'en' | 'zh') => {
    setCurrentLang(lang)
    setLang(lang)
    onLangChanged()
    Taro.showToast({ title: i18n[lang].languageSet, icon: 'none' })
  }

  const handleToggleTheme = (mode: ThemeMode) => {
    setCurrentTheme(mode)
    updateTheme(mode)
    Taro.showToast({ title: t.themeSet[mode], icon: 'none' })
  }

  const handleSupport = () => {
    Taro.setClipboardData({
      data: SUPPORT_EMAIL,
      success: () => Taro.showToast({ title: t.emailCopied, icon: 'success' })
    })
  }

  const handleWebsite = () => {
    if (typeof window !== 'undefined') {
      window.open(SUPPORT_WEBSITE, '_blank')
      Taro.showToast({ title: t.websiteOpen, icon: 'none' })
    }
  }

  return (
    <View className="settings-overlay" onClick={onClose}>
      <View className="settings-card" onClick={e => e.stopPropagation()}>
        <View className="card-header">
          <Text className="title">⚙️ {t.title}</Text>
          <View className="close-btn" onClick={onClose}>
            <Text>✕</Text>
          </View>
        </View>

        <View className="setting-section">
          <Text className="section-label">{t.language}</Text>
          <View className="segmented-control">
            <Button
              className={`seg-btn ${currentLang === 'en' ? 'active' : ''}`}
              onClick={() => handleToggleLang('en')}
            >
              English
            </Button>
            <Button
              className={`seg-btn ${currentLang === 'zh' ? 'active' : ''}`}
              onClick={() => handleToggleLang('zh')}
            >
              中文
            </Button>
          </View>
        </View>

        <View className="setting-section">
          <Text className="section-label">{t.appearance}</Text>
          <View className="segmented-control">
            <Button
              className={`seg-btn ${currentTheme === 'system' ? 'active' : ''}`}
              onClick={() => handleToggleTheme('system')}
            >
              {t.themeSystem}
            </Button>
            <Button
              className={`seg-btn ${currentTheme === 'light' ? 'active' : ''}`}
              onClick={() => handleToggleTheme('light')}
            >
              ☀️ {t.themeLight}
            </Button>
            <Button
              className={`seg-btn ${currentTheme === 'dark' ? 'active' : ''}`}
              onClick={() => handleToggleTheme('dark')}
            >
              🌙 {t.themeDark}
            </Button>
          </View>
        </View>

        <View className="setting-section">
          <Text className="section-label">{t.productInfo}</Text>
          <View className="info-card">
            <Text className="info-title">BrainActive</Text>
            <Text className="info-sub">{t.productSub}</Text>
            <Text className="info-ver">{t.version}</Text>
          </View>
        </View>

        <View className="support-actions">
          <Button className="btn-support" onClick={handleSupport}>
            💬 {t.support}
          </Button>
          <Text className="support-email">{SUPPORT_EMAIL}</Text>
          <Button className="btn-website" onClick={handleWebsite}>
            🌐 {t.website}
          </Button>
          <Text className="website-url" onClick={handleWebsite}>{SUPPORT_WEBSITE}</Text>
        </View>
      </View>
    </View>
  )
}
