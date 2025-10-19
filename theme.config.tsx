import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>📚 開発ナレッジベース</span>,
  project: {
    link: 'https://github.com/yourusername/dev-docs',
  },
  docsRepositoryBase: 'https://github.com/yourusername/dev-docs/tree/main',
  footer: {
    text: '開発ナレッジベース - 継続的にメンテナンスされる技術仕様書',
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – 開発ナレッジベース'
    }
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="開発ナレッジベース" />
      <meta property="og:description" content="アプリケーション開発のための技術仕様書・ガイド集" />
    </>
  ),
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    text: 'このページを編集 →',
  },
  feedback: {
    content: 'フィードバックを送る →',
  },
  navigation: {
    prev: true,
    next: true,
  },
}

export default config
