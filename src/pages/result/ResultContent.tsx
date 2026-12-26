import React, { useState, useEffect, useMemo } from 'react'
import { View, Text, Button, ScrollView } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import {
  getStreak,
  getWrongQuestions,
  canStartPractice,
  isPro,
  getLang,
  getQuizHistory
} from '@/utils/storage'
import { Share } from '@capacitor/share'
import { SHARE_CONFIG } from '@/config/share'
import QuotaOverlay from '@/components/QuotaOverlay'
import WeakAreaInsightModal from '@/components/WeakAreaInsightModal'
import { findMeaningfulWeakArea, TopicPerformance } from '@/utils/quizInsights'
import { maybeRequestInAppReview } from '@/utils/inAppReview'
import './index.scss'

const i18n = {
  en: {
    victory: 'Great Job, Hero!',
    score_prefix: 'Session Score',
    legend: 'Quest Legend 🏆',
    avenger: 'Elite Thinker 🌟',
    knight: 'Master Solver 🛡️',
    trainee: 'Rising Mind 🌱',
    restart: 'Start New Practice',
    retry_wrong: 'Review Mistakes',
    share_victory: 'Share Your Progress',
    go_home: 'Back to Home',
    keep_practicing: 'Every puzzle sharpens your thinking skills.',
    perfect_score: '🎉 Perfect Score! Outstanding work!',
    share_btn: 'Challenge a Friend',
    share_card_eyebrow: 'SHAREABLE ACHIEVEMENT',
    share_card_sub: 'BrainActive · Singapore P3 Thinking Skills',
    share_accuracy: 'Accuracy',
    share_streak: 'Streak',
    share_copy_link: 'Copy challenge text',
    time: 'Time',
    pro_unlocked_msg: 'Pro Member Active',
    pro_unlimited: 'You have unlimited thinking skills practice',
    share_unlock: 'Unlock Unlimited Practice',
    power_up_desc: 'Unlimited rounds, step-by-step AI coach, and analytics.',
    pro_feature_cta: 'Unlock Pro Access',
    copied: 'Result copied! Share with your friends!',
    no_mistakes: 'No mistakes to review! Outstanding! 🎉'
  },
  zh: {
    victory: '太棒了，思维小英雄！',
    score_prefix: '本次成绩',
    legend: '思维传奇 🏆',
    avenger: '解题大师 🌟',
    knight: '逻辑高手 🛡️',
    trainee: '思维新星 🌱',
    restart: '开始新挑战',
    retry_wrong: '复习错题',
    share_victory: '分享你的进步',
    go_home: '返回首页',
    keep_practicing: '每一次练习都会让你的思维更敏捷。',
    perfect_score: '🎉 满分！表现非常出色！',
    share_btn: '邀请好友挑战',
    share_card_eyebrow: '专属成就卡',
    share_card_sub: 'BrainActive · 新加坡小三高能力思维',
    share_accuracy: '正确率',
    share_streak: '连胜',
    share_copy_link: '复制挑战文案',
    time: '用时',
    pro_unlocked_msg: 'Pro 会员已激活',
    pro_unlimited: '你已拥有无限思维练习权限',
    share_unlock: '解锁无限思维练习',
    power_up_desc: '无限练习轮次、AI 导师分步解析与学习统计。',
    pro_feature_cta: '升级 Pro',
    copied: '成绩已复制，快去分享吧！',
    no_mistakes: '全部答对，没有错题！🎉'
  }
}

export default function ResultContent() {
  const router = useRouter()
  const lang = (getLang() || 'en') as 'en' | 'zh'
  const t = i18n[lang] || i18n.en

  const score = parseInt(router.params.score || '0', 10)
  const total = parseInt(router.params.total || '5', 10)
  const timeSec = parseInt(router.params.time || '0', 10)
  const flawless = router.params.flawless === '1'

  const [isLoading, setIsLoading] = useState(true)
  const [animatedScore, setAnimatedScore] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showQuota, setShowQuota] = useState(false)
  const [proActive, setProActive] = useState(false)
  const [weakAreaInsight, setWeakAreaInsight] = useState<TopicPerformance | null>(null)
  const [showWeakAreaInsight, setShowWeakAreaInsight] = useState(false)

  const streak = getStreak()
  const wrongList = getWrongQuestions()
  const wrongCount = Math.max(0, total - score)
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0

  // Memoize confetti specs so score count-up re-renders never flicker confetti
  const confettiPieces = useMemo(() => {
    const colors = ['#0284c7', '#38bdf8', '#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
    return Array.from({ length: 28 }).map((_, i) => ({
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 1.5}s`,
      animationDuration: `${1.8 + Math.random() * 2}s`,
      backgroundColor: colors[i % colors.length],
      width: `${7 + Math.random() * 8}px`,
      height: `${7 + Math.random() * 8}px`,
      borderRadius: Math.random() > 0.5 ? '50%' : '3px'
    }))
  }, [])

  useEffect(() => {
    setProActive(isPro())
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return
    if (percentage >= 80) setShowConfetti(true)

    try {
      const insight = findMeaningfulWeakArea(getQuizHistory())
      setWeakAreaInsight(insight)
      setShowWeakAreaInsight(Boolean(insight))
    } catch (error) {
      console.warn('[BrainActive Result] Weak-area insight unavailable', error)
    }

    // [IN-APP REVIEW — isolated] Counts NEW Quick Test sessions toward review
    // eligibility and, when due, initiates ONE native Play review request
    // asynchronously. Fire-and-forget: never blocks or alters Result behavior.
    // router.params.mode === 'quick_test' only for fresh Quick Tests
    // (retry/pro sessions carry a different or no mode and are skipped).
    try {
      void maybeRequestInAppReview({
        mode: router.params.mode,
        totalQuestions: total,
        isQuickMode: router.params.mode === 'quick_test',
        resultKey: `ba|${score}|${total}|${timeSec}`,
      })
    } catch {
      // Review is non-critical; the Result flow continues untouched.
    }

    const duration = 700
    const steps = 25
    const increment = score / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= score) {
        setAnimatedScore(score)
        clearInterval(interval)
      } else {
        setAnimatedScore(Math.round(current))
      }
    }, duration / steps)

    return () => clearInterval(interval)
  }, [isLoading, score, percentage])

  const getRatingText = () => {
    if (percentage >= 100) return t.legend
    if (percentage >= 80) return t.avenger
    if (percentage >= 50) return t.knight
    return t.trainee
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return lang === 'zh' ? `${m}分 ${s}秒` : `${m}m ${s}s`
  }

  const handleRestart = () => {
    if (!canStartPractice()) {
      setShowQuota(true)
      return
    }
    Taro.redirectTo({
      url: '/pages/quiz/index?mode=quick_test'
    })
  }

  const handleReviewMistakes = () => {
    if (wrongList.length === 0) {
      Taro.showToast({ title: t.no_mistakes, icon: 'none' })
      return
    }
    Taro.navigateTo({
      url: '/pages/quiz/index?mode=retry'
    })
  }

  const buildShareText = () => {
    const rank = getRatingText()
    if (lang === 'zh') {
      const streakLine = streak >= 2 ? ` · 🔥 已连续打卡 ${streak} 天` : ''
      return `我在 BrainActive 新加坡小三高能力思维训练拿到 ${score}/${total}（${percentage}%）— ${rank}${streakLine}！\n敢来挑战今天的 5 道思维题吗？🧠\n${SHARE_CONFIG.url}`
    }
    const streakLine = streak >= 2 ? ` · 🔥 ${streak}-day streak` : ''
    return `I scored ${score}/${total} (${percentage}%) on BrainActive Singapore P3 Thinking Skills — ${rank}${streakLine}!\nThink you can beat my score on today's 5 puzzles? 🧠\n${SHARE_CONFIG.url}`
  }

  const handleCopyShare = () => {
    Taro.setClipboardData({
      data: buildShareText(),
      success: () => {
        Taro.showToast({ title: t.copied, icon: 'success' })
      }
    })
  }

  const handleShare = async () => {
    const text = buildShareText()
    try {
      await Share.share({
        title: lang === 'zh' ? '我的 BrainActive 成就' : 'My BrainActive Achievement',
        text,
        url: SHARE_CONFIG.url,
        dialogTitle: t.share_victory
      })
    } catch {
      handleCopyShare()
    }
  }

  const handleGoPro = () => {
    const url = '/pages/pro/index'
    Taro.navigateTo({
      url
    }).catch(() => Taro.reLaunch({ url }))
  }

  const handleHome = () => {
    Taro.reLaunch({
      url: '/pages/home/index'
    })
  }

  if (isLoading) {
    return (
      <View className="result-container">
        <View className="loading-container">
          <View className="loading-spinner" />
          <Text className="loading-text">{lang === 'en' ? 'Calculating your results...' : '正在计算成绩...'}</Text>
        </View>
      </View>
    )
  }

  return (
    <View className="result-container">
      {/* Confetti celebration for score >= 80% */}
      {showConfetti && (
        <View className="confetti-container" aria-hidden="true">
          {confettiPieces.map((pieceStyle, i) => (
            <View
              key={i}
              className="confetti-piece"
              style={pieceStyle}
            />
          ))}
        </View>
      )}

      <ScrollView scrollY className="result-scroll">
        {/* Victory Header */}
        <View className="victory-header">
          <Text className="victory-title">{t.victory}</Text>
          <View className="rating-text-banner">
            <Text className="rating-text">{getRatingText()}</Text>
          </View>
        </View>

        {/* Score Circle & Section */}
        <View className="score-section">
          <Text className="score-label">{t.score_prefix}</Text>
          <View className="score-circle">
            <Text className="score-num">{animatedScore}</Text>
            <View className="score-divider" />
            <Text className="score-total">/ {total}</Text>
          </View>

          {timeSec > 0 && (
            <Text className="time-display">
              {t.time}: {formatTime(timeSec)}
            </Text>
          )}
        </View>

        {/* Perfect Score Celebration (only when truly flawless: no skips & all first-try correct) */}
        {score === total && total > 0 && flawless && (
          <View className="perfect-score-celebration">
            <Text className="perfect-score-text">{t.perfect_score}</Text>
          </View>
        )}

        {/* Hero Encouragement */}
        <View className="hero-encouragement">
          <Text className="encouragement-emoji">
            {score === total ? '🏆' : score >= total * 0.8 ? '🌟' : score >= total * 0.5 ? '💪' : '🌱'}
          </Text>
          <Text className="encouragement-text">{t.keep_practicing}</Text>
        </View>

        {/* Action Buttons */}
        <View className="result-actions-block">
          {wrongCount > 0 && (
            <View className="primary-actions">
              <View className="action-btn-large retry" onClick={handleReviewMistakes}>
                <View className="btn-content">
                  <Text className="btn-text">{t.retry_wrong}</Text>
                  <View className="count-badge-inline">{wrongCount}</View>
                </View>
              </View>
            </View>
          )}

          <View className="secondary-actions">
            <View className="action-btn-medium restart" onClick={handleRestart}>
              <Text className="btn-text">{t.restart}</Text>
            </View>
          </View>

          {/* Shareable Achievement Card */}
          <View className="result-share-container">
            <View className="share-preview-card">
              <Text className="share-card-eyebrow">🧠 {t.share_card_eyebrow}</Text>
              <Text className="share-card-rank">{getRatingText()}</Text>
              <View className="share-card-metrics">
                <View className="share-metric">
                  <Text className="share-metric-value">{score}/{total}</Text>
                  <Text className="share-metric-label">{t.score_prefix}</Text>
                </View>
                <View className="share-metric-divider" />
                <View className="share-metric">
                  <Text className="share-metric-value">{percentage}%</Text>
                  <Text className="share-metric-label">{t.share_accuracy}</Text>
                </View>
                {streak > 0 && (
                  <>
                    <View className="share-metric-divider" />
                    <View className="share-metric">
                      <Text className="share-metric-value">🔥 {streak}</Text>
                      <Text className="share-metric-label">{t.share_streak}</Text>
                    </View>
                  </>
                )}
              </View>
              <Text className="share-card-sub">{t.share_card_sub}</Text>
              <View className="share-action-btn" onClick={handleShare}>
                <Text className="btn-text">🚀 {t.share_btn}</Text>
              </View>
              <Text className="share-copy-link" onClick={handleCopyShare}>
                📋 {t.share_copy_link}
              </Text>
            </View>
          </View>
        </View>

        {/* Pro CTA Card */}
        <View className="pro-cta-bottom" onClick={() => handleGoPro()}>
          <View className={`pro-card ${proActive ? 'active' : ''}`}>
            <Text className="pro-title">
              🚀 {proActive ? t.pro_unlocked_msg : t.share_unlock}
            </Text>
            <Text className="pro-desc">
              {proActive ? t.pro_unlimited : t.power_up_desc}
            </Text>
            {!proActive && (
              <Button className="pro-btn">{t.pro_feature_cta}</Button>
            )}
          </View>
        </View>

        {/* Bottom Home Link */}
        <View className="global-home-bottom-link" onClick={handleHome}>
          <Text className="bottom-home-icon">⌂</Text>
        </View>

        <View className="footer-spacer" />
      </ScrollView>

      <QuotaOverlay
        isOpen={showQuota}
        onClose={() => setShowQuota(false)}
        onUnlocked={() => {
          Taro.redirectTo({ url: '/pages/quiz/index?mode=quick_test' })
        }}
      />

      {weakAreaInsight && (
        <WeakAreaInsightModal
          isOpen={showWeakAreaInsight}
          insight={weakAreaInsight}
          lang={lang}
          onClose={() => setShowWeakAreaInsight(false)}
        />
      )}
    </View>
  )
}
