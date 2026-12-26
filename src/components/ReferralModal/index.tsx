import React, { useState } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Share } from '@capacitor/share'
import { getLang, getStreak } from '@/utils/storage'
import { SHARE_CONFIG } from '@/config/share'
import './index.scss'

interface ReferralModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const i18n = {
  en: {
    badge: 'THINKING CHALLENGE',
    title: 'Share BrainActive',
    desc: 'Know a P3 parent or student who enjoys puzzles? Invite them to try 5 daily thinking questions — free!',
    previewLabel: 'MESSAGE PREVIEW',
    shareNow: 'Share Challenge Now',
    copyLink: 'Copy Message & Link',
    copied: 'Copied! Ready to paste & share.',
    copiedBtn: 'Copied ✓',
    note: 'Works with WhatsApp, WeChat, Telegram & more.'
  },
  zh: {
    badge: '每日思维挑战',
    title: '分享给亲友',
    desc: '身边有喜欢动脑的小三同学或家长吗？邀请他们一起体验每天 5 道高能力思维题！',
    previewLabel: '分享内容预览',
    shareNow: '立即发送挑战',
    copyLink: '复制文案和链接',
    copied: '已复制，快去分享吧！',
    copiedBtn: '已复制 ✓',
    note: '支持微信、WhatsApp、Telegram 等应用。'
  }
}

export default function ReferralModal({ isOpen, onClose }: ReferralModalProps) {
  const [copiedRecently, setCopiedRecently] = useState(false)
  const lang = (getLang() || 'en') as 'en' | 'zh'
  const t = i18n[lang]

  if (!isOpen) return null

  const streak = getStreak()
  const inviteMessage = lang === 'zh'
    ? (streak >= 2
      ? `我已在 BrainActive 连续打卡 ${streak} 天啦！每天 5 道新加坡小三高能力思维题，越练越聪明 🧠\n你也来试试看？\n${SHARE_CONFIG.url}`
      : `推荐一个超棒的新加坡小三高能力思维训练 App — BrainActive！\n每天 5 道逻辑、图形与推理好题，一起越练越聪明 🧠\n免费下载：\n${SHARE_CONFIG.url}`)
    : (streak >= 2
      ? `I'm on a ${streak}-day thinking streak on BrainActive! 5 fun Singapore P3 High Ability questions a day 🧠\nThink you can keep up?\n${SHARE_CONFIG.url}`
      : `Found a great app for Singapore P3 High Ability Thinking Skills — BrainActive!\n5 daily logic, pattern & reasoning puzzles. Free to start 🧠\nTry it here:\n${SHARE_CONFIG.url}`)

  const handleCopy = () => {
    Taro.setClipboardData({
      data: inviteMessage,
      success: () => {
        setCopiedRecently(true)
        Taro.showToast({ title: t.copied, icon: 'success' })
        setTimeout(() => setCopiedRecently(false), 2000)
      }
    })
  }

  const handleShare = async () => {
    try {
      await Share.share({
        title: t.title,
        text: inviteMessage,
        url: SHARE_CONFIG.url,
        dialogTitle: t.title
      })
    } catch {
      handleCopy()
    }
  }

  return (
    <View className="referral-overlay" onClick={onClose}>
      <View className="referral-card" onClick={e => e.stopPropagation()}>
        <View className="card-header">
          <View className="header-left">
            <Text className="header-badge">🧠 {t.badge}</Text>
            <Text className="title">{t.title}</Text>
          </View>
          <View className="close-btn" onClick={onClose}>
            <Text>✕</Text>
          </View>
        </View>

        <Text className="desc">{t.desc}</Text>

        <View className="preview-box">
          <Text className="preview-label">{t.previewLabel}</Text>
          <Text className="preview-text">{inviteMessage}</Text>
        </View>

        <Button className="btn-share" onClick={handleShare}>
          🚀 {t.shareNow}
        </Button>

        <Button className={`btn-copy-secondary ${copiedRecently ? 'copied' : ''}`} onClick={handleCopy}>
          {copiedRecently ? t.copiedBtn : `📋 ${t.copyLink}`}
        </Button>

        <Text className="share-note">{t.note}</Text>
      </View>
    </View>
  )
}
