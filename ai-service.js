/**
 * AI 服务模块 - DeepSeek API 集成
 */

class AIService {
  constructor(config) {
    this.config = {
      provider: config.provider || 'deepseek',
      apiKey: config.apiKey,
      baseUrl: config.baseUrl || 'https://api.deepseek.com',
      model: config.model || 'deepseek-chat',
      temperature: config.temperature || 0.7,
      maxTokens: config.maxTokens || 2000,
      testMode: config.testMode || false // 测试模式
    };
    
    // 验证配置
    if (!this.config.apiKey && !this.config.testMode) {
      console.error('AI Service: API Key is required');
    }
    
    if (this.config.testMode) {
      console.warn('AI Service: Running in TEST MODE - using mock responses');
    }
  }

  /**
   * 调用 DeepSeek API
   */
  async chat(messages, options = {}) {
    // 测试模式：返回模拟响应
    if (this.config.testMode) {
      return this.getMockResponse(messages);
    }
    
    try {
      // 验证 messages 参数
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        throw new Error('无效的消息参数');
      }
      
      const response = await fetch(`${this.config.baseUrl}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: messages,
          temperature: options.temperature || this.config.temperature,
          max_tokens: options.maxTokens || this.config.maxTokens,
          stream: false
        })
      });

      if (!response.ok) {
        let errorMessage = 'API 请求失败';
        
        // 根据 HTTP 状态码提供更详细的错误信息
        if (response.status === 403) {
          errorMessage = 'API 密钥无效或无权访问，请检查 API 密钥是否正确';
        } else if (response.status === 401) {
          errorMessage = '身份验证失败，请检查 API 密钥';
        } else if (response.status === 429) {
          errorMessage = '请求过于频繁，请稍后再试';
        } else if (response.status === 500) {
          errorMessage = '服务器内部错误，请稍后再试';
        }
        
        try {
          const error = await response.json();
          errorMessage = error.error?.message || errorMessage;
        } catch (e) {
          // 如果解析错误响应失败，使用默认错误消息
          console.error('解析错误响应失败:', e);
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      
      // 验证响应数据结构
      if (!data || !data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('无效的 API 响应数据');
      }
      
      return {
        success: true,
        content: data.choices[0].message.content || '',
        usage: data.usage
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        success: false,
        error: error.message || '未知错误'
      };
    }
  }
  
  /**
   * 测试模式下的模拟响应
   */
  getMockResponse(messages) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userMessage = messages[messages.length - 1].content;
        let mockContent = '';
        
        if (userMessage.includes('家族') || userMessage.includes('芬威')) {
          mockContent = `# 芬威家族

## 概述
**芬威**是诺多族的初代至高王，他的三个儿子分别是：

1. **费艾诺** - 精灵宝钻创造者
2. **芬国昐** - 诺多族至高王
3. **菲纳芬** - 阿门洲诺多族王

## 重要事迹
费艾诺创造了**精灵宝钻**，这些宝石成为了整个故事的核心。

> “精灵宝钻蕴含着双圣树的光芒，是精灵工艺的高峰之作。”`;
        } else if (userMessage.includes('精灵宝钻')) {
          mockContent = `# 精灵宝钻

## 创造者
**费艾诺**在维林诺创造了三颗精灵宝钻。

## 特点
- 蕴含着**维林诺双圣树**的光芒
- 被誉为最伟大的精灵工艺作品
- 成为了无数悲剧的根源

## 命运
1. 被**魔苟斯**窃取
2. 引发了费艾诺誓言
3. 导致了诺多族的叛乱

**精灵宝钻数量**：3颗  
**存放地点**：初为维林诺，后被窃至安格班`;
        } else if (userMessage.includes('魔苟斯')) {
          mockContent = `# 魔苟斯

## 基本信息
- **原名**：米尔寇
- **身份**：堵落的埃努
- **别名**：黑暗大敌

## 主要罪行
1. 窃取精灵宝钻
2. 摧毁双圣树
3. 杀害芬威

## 最终结局
在**愤怒之战**中被维拉击败，被驱逐到虚空之外。

---

> *“他是中洲世界最大的邪恶力量。”*`;
        } else {
          mockContent = `# 《精灵宝钻》

## 作品简介
《精灵宝钻》是 **J.R.R.托尔金**创作的史诗奇幻作品，描述了中洲世界从创世到第三纪元结束的历史。

### 主要内容
1. **创世神话** - 伊露维塔的创造
2. **精灵的觉醒** - 首生儿女的诞生
3. **精灵宝钻的创造** - 费艾诺的杰作
4. **诺多族的叛乱** - 离开阿门洲
5. **与魔苟斯的战争** - 第一纪元的主线

---

**注意**：这是一个*测试响应*，实际 API 将提供更详细的回答。`;
        }
        
        resolve({
          success: true,
          content: mockContent,
          usage: { total_tokens: 100 }
        });
      }, 1000);
    });
  }

  /**
   * 生成家族树相关的对话提示
   */
  generateFamilyTreePrompt(characterName, context) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金《精灵宝钻》的专家。请用生动、富有诗意的语言，为用户讲解中洲世界的家族历史和人物关系。回答要准确、详细，并带有史诗般的叙事风格。`
      },
      {
        role: 'user',
        content: `请详细介绍${characterName}的家族背景、血脉传承和重要事迹。${context ? '背景信息：' + context : ''}`
      }
    ];
  }

  /**
   * 生成大事年表相关的对话提示
   */
  generateTimelinePrompt(event, year, context) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金《精灵宝钻》的历史学家。请用史诗般的语言，为用户讲解中洲世界第一纪元的重大历史事件，包括事件的起因、经过、影响和历史意义。`
      },
      {
        role: 'user',
        content: `请详细讲解发生在${year}的"${event}"事件，包括历史背景、参与者、过程和深远影响。${context ? '相关信息：' + context : ''}`
      }
    ];
  }

  /**
   * 生成故事地图相关的对话提示
   */
  generateMapPrompt(location, context) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金《精灵宝钻》的地理学家。请用优美的语言，为用户讲解中洲世界的地理位置、重要地标和发生在此地的重大事件。`
      },
      {
        role: 'user',
        content: `请详细介绍中洲世界的"${location}"，包括地理位置、历史意义、重要事件和相关传说。${context ? '补充信息：' + context : ''}`
      }
    ];
  }

  /**
   * 生成种族故事线相关的对话提示
   */
  generateRacePrompt(race, aspect, context) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金《精灵宝钻》的种族文化专家。请用富有诗意和哲学深度的语言，为用户讲解中洲世界各种族的特征、文化、命运和在历史中的角色。`
      },
      {
        role: 'user',
        content: `请详细讲解${race}的${aspect}，包括种族特性、文化传统、历史命运和在精灵宝钻故事中的重要性。${context ? '相关内容：' + context : ''}`
      }
    ];
  }

  /**
   * 生成核心主题相关的对话提示
   */
  generateThemePrompt(theme, context) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金《精灵宝钻》的文学评论家和哲学家。请用深刻、富有洞察力的语言，为用户解析作品中的核心主题、象征意义和哲学思想。`
      },
      {
        role: 'user',
        content: `请深入分析《精灵宝钻》中"${theme}"这一主题，包括具体体现、象征意义、哲学内涵和对现代读者的启示。${context ? '相关内容：' + context : ''}`
      }
    ];
  }

  /**
   * 自由对话提示
   */
  generateCustomPrompt(question) {
    return [
      {
        role: 'system',
        content: `你是一位精通托尔金作品的专家，特别是《精灵宝钻》。请用生动、准确、富有诗意的语言回答用户关于中洲世界的问题。`
      },
      {
        role: 'user',
        content: question
      }
    ];
  }
}

// 导出服务
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AIService;
}
