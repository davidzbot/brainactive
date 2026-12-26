import React, { useState, useEffect } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { getCollectedQuestions, removeCollectedQuestion } from '@/utils/storage'
import { localizeTopic, localizeLevel } from '@/utils/topics'

interface CollectionTabProps {
  lang: 'en' | 'zh'
  refreshKey?: number
}

export default function CollectionTab({ lang, refreshKey = 0 }: CollectionTabProps) {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    const list = getCollectedQuestions()
    setItems(list || [])
  }, [refreshKey])

  const openQuestion = (q: any) => {
    Taro.navigateTo({
      url: `/pages/quiz/index?mode=retry&ids=${q.id}`
    })
  }

  const handleRemove = (q: any, e: any) => {
    e.stopPropagation()
    removeCollectedQuestion(q.id)
    setItems(getCollectedQuestions())
    Taro.showToast({ title: lang === 'zh' ? '已移除收藏' : 'Removed', icon: 'none' })
  }

  const translations = {
    en: {
      title: 'Saved Questions',
      empty: 'No saved questions yet.\nTap ☆ on any question to save it to your collection!',
      start: 'Start Practice',
      count: 'Saved',
      retry: 'Review All'
    },
    zh: {
      title: '收藏的题目',
      empty: '还没有收藏的题目。\n在练习时点击 ☆ 即可收藏！',
      start: '去探索题目',
      count: '题已收藏',
      retry: '复习全部'
    }
  }

  const t = translations[lang] || translations.en

  if (items.length === 0) {
    return (
      <View className="empty-stats-hero">
        <Text className="empty-emoji">📑</Text>
        <Text className="empty-title">{t.title}</Text>
        <Text className="empty-desc">{t.empty}</Text>
        <Button
          className="start-btn empty-start-btn"
          onClick={() => Taro.navigateTo({ url: '/pages/quiz/index?mode=quick_test' })}
        >
          {t.start}
        </Button>
      </View>
    )
  }

  return (
    <View className="collection-wrapper">
      <View className="collection-header">
        <Text className="collection-title">{t.title}</Text>
        <Text className="collection-count">{items.length} {t.count}</Text>
      </View>

      <View className="collection-list">
        {items.map((item, idx) => (
          <View key={item.id || idx} className="collection-card" onClick={() => openQuestion(item)}>
            <View className="card-top">
              <Text className="card-topic">{localizeTopic(item.topic || item.domain, lang)}</Text>
              <Text className="card-level">{localizeLevel(item.level, lang)}</Text>
              <View className="card-remove" onClick={(e) => handleRemove(item, e)}>
                <Text className="card-remove-icon">✕</Text>
              </View>
            </View>
            <Text className="card-question-preview">{item.question}</Text>
            <View className="card-bottom">
              <Text className="card-cta">{lang === 'zh' ? '再练一次 →' : 'Practice Again →'}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
