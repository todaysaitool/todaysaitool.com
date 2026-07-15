export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  model: string;
  category: string;
  tags: string[];
  screenshot?: string;
}

export const prompts: Prompt[] = [
  {
    id: "gpt4-image-gen",
    title: "专业产品摄影提示词",
    description: "生成高质量的产品摄影图片，适用于电商、广告等场景。支持多种产品类型和拍摄风格。",
    content: `Create a professional product photography image of [product]. 
Style: minimalist, clean background, soft studio lighting.
Camera: 85mm f/1.8, ISO 100, 1/125s.
Lighting: three-point lighting setup with key light at 45°, fill light at 30%, backlight for separation.
Mood: premium, elegant, modern.
Output: 4K resolution, commercial grade, photorealistic.`,
    model: "GPT-4o",
    category: "图片",
    tags: ["产品摄影", "电商", "商业"],
  },
  {
    id: "claude-code-review",
    title: "代码审查助手",
    description: "让 AI 帮你审查代码质量、安全性和性能问题，同时提供改进建议。",
    content: `You are an expert code reviewer. Review the following code and provide feedback on:
1. Code quality and readability
2. Potential bugs and edge cases
3. Performance optimizations
4. Security vulnerabilities
5. Best practices and style

For each issue found, provide:
- Severity (Critical/Major/Minor)
- Explanation
- Suggested fix

Code to review:
\`\`\`
[paste your code here]
\`\`\``,
    model: "Claude 4",
    category: "编程",
    tags: ["代码审查", "质量", "安全"],
  },
  {
    id: "midjourney-poster",
    title: "电影海报设计提示词",
    description: "生成电影风格的海报设计，支持科幻、奇幻、悬疑等多种题材。",
    content: `A cinematic movie poster featuring [describe scene/character].
Style: epic, dramatic lighting, deep shadows, cinematic composition.
Color palette: [describe colors], high contrast.
Text style: bold, cinematic title font, centered.
Mood: mysterious, intense, thrilling.
Aspect ratio: 2:3.
--ar 2:3 --style raw --v 6.1 --s 750`,
    model: "Midjourney",
    category: "图片",
    tags: ["海报", "电影风格", "设计"],
  },
  {
    id: "deepseek-writing",
    title: "SEO 文章写作模板",
    description: "生成符合 SEO 优化的长篇文章，包含标题、元描述、关键词布局和内链策略。",
    content: `请根据以下要求撰写一篇 SEO 优化的博客文章：

主题：[填写主题]
目标关键词：[填写关键词]
目标受众：[描述目标读者]
文章长度：1500-2000字

要求：
1. 吸引人的标题（包含主要关键词）
2. 引人入胜的开头段落
3. 合理使用 H2/H3 标题层级
4. 每段 100-150 字，易于阅读
5. 自然嵌入关键词（密度 1-2%）
6. 包含 FAQ 部分
7. 强有力的结尾和 CTA

输出格式：
- 标题标签（Title Tag）
- 元描述（Meta Description）
- 文章正文（Markdown 格式）
- SEO 关键词列表`,
    model: "DeepSeek-V4",
    category: "写作",
    tags: ["SEO", "博客", "内容创作"],
  },
  {
    id: "gpt4-video-script",
    title: "短视频脚本生成器",
    description: "生成抖音/Reels/Shorts 风格的短视频脚本，包含分镜、台词和拍摄指导。",
    content: `Generate a short-form video script for [topic].

Format: 60-second vertical video
Platform: [TikTok/Reels/Shorts]

Structure:
- Hook (0-3s): Attention-grabbing opening
- Problem (3-15s): Identify the pain point
- Solution (15-40s): Present your answer
- Proof (40-50s): Quick demonstration or testimonial
- CTA (50-60s): Call to action

Include for each segment:
- Visual description
- On-screen text
- Voiceover script
- Background music mood

Output: Table format with columns for Time, Visual, Audio, Text`,
    model: "GPT-4o",
    category: "视频",
    tags: ["短视频", "脚本", "抖音", "Reels"],
  },
  {
    id: "claude-data-analysis",
    title: "数据分析与可视化",
    description: "对数据集进行全面分析，生成洞察报告和数据可视化建议。",
    content: `You are a data analyst. Analyze the following dataset and provide:

1. **Data Overview**: Row count, columns, data types, missing values
2. **Key Statistics**: Mean, median, min, max, standard deviation for numerical columns
3. **Insights**: Top 3-5 interesting patterns or anomalies found
4. **Visualization Recommendations**: 
   - Best chart types for each insight
   - What each visualization should highlight
5. **Actionable Recommendations**: Based on the data

Dataset:
\`\`\`
[paste your data here - CSV format preferred]
\`\`\`

Please format the output with clear sections and markdown tables.`,
    model: "Claude 4",
    category: "编程",
    tags: ["数据分析", "可视化", "报告"],
  },
  {
    id: "kling-video-gen",
    title: "AI 视频生成提示词",
    description: "用 Kling 生成高质量 AI 视频，包含运动轨迹、场景转换和特效描述。",
    content: `A [style] video showcasing [subject/scene].

Camera movement: slow pan from left to right, smooth tracking shot.
Lighting: golden hour, warm sunlight filtering through trees.
Subject: [describe subject], in motion, natural pose.
Background: [describe background], depth of field blur.
Duration: 5 seconds.
Motion: [describe specific movement], fluid and natural.
Atmosphere: dreamy, cinematic, ethereal.

Negative prompt: static, blurry, low quality, distortion, unnatural movement.`,
    model: "Kling",
    category: "视频",
    tags: ["AI视频", "动态", "Kling"],
  },
  {
    id: "deepseek-translation",
    title: "专业翻译精修",
    description: "高质量多语言翻译，保留原文语气、风格和文化语境。",
    content: `请将以下内容从[源语言]翻译成[目标语言]。

要求：
1. 准确传达原文意思
2. 保留原文的语气和风格
3. 符合目标语言表达习惯
4. 注意文化差异，适当本地化
5. 专业术语保持一致

原文：
\`\`\`
[在此粘贴原文]
\`\`\`

输出格式：
- 译文（主要输出）
- 关键翻译说明（如有特殊处理需解释）
- 保留的专业术语列表`,
    model: "DeepSeek-V4",
    category: "写作",
    tags: ["翻译", "多语言", "本地化"],
  },
  {
    id: "sd-ai-art",
    title: "AI 艺术风格转换",
    description: "将普通照片转换成油画、水彩、素描等艺术风格。",
    content: `Transform [photo/subject] into [art style] painting.

Art style: [oil painting / watercolor / pencil sketch / anime / cyberpunk]
Brush technique: [thick impasto / soft wash / cross-hatching]
Color palette: [warm / cool / monochromatic / vibrant]
Texture: [canvas / paper / digital]
Lighting: [studio / natural / dramatic]

Details to preserve:
- Original composition
- Key identifying features
- Emotional atmosphere

--style raw --stylize 300 --v 6.1`,
    model: "Stable Diffusion",
    category: "图片",
    tags: ["艺术", "风格转换", "绘画"],
  },
  {
    id: "gemini-research",
    title: "文献综述助手",
    description: "快速梳理学术文献，提取关键发现、方法论和研究趋势。",
    content: `Review the following academic papers and provide a comprehensive literature review.

Papers: [list paper titles or paste abstracts]

Structure your review with:
1. **Research Landscape**: Major themes and sub-fields
2. **Methodology Comparison**: Different approaches used
3. **Key Findings**: Summarize 5-7 most important findings
4. **Research Gaps**: What's missing or needs more investigation
5. **Future Directions**: 3 promising research directions

Format each finding with:
- Paper reference
- Core result
- Significance (1-5 scale)`,
    model: "Gemini 2.0",
    category: "写作",
    tags: ["学术", "文献", "研究"],
  },
  {
    id: "gpt4-podcast-script",
    title: "播客对话脚本",
    description: "生成自然流畅的播客对话脚本，包含主持人互动、话题过渡和精彩段落。",
    content: `Create a podcast script for a 20-minute episode.

Topic: [topic]
Format: Host + Guest interview
Tone: [casual / professional / educational / entertaining]

Structure:
1. **Intro (2 min)**: Host introduces topic and guest
   - Hook question
   - Guest background (30 sec)
   - Episode preview

2. **Deep Dive (12 min)**: Main discussion
   - 3-4 key questions
   - Allow for natural follow-ups
   - Include 1-2 personal anecdotes

3. **Quick Takes (4 min)**: Rapid-fire segment
   - 5 rapid questions, quick answers

4. **Wrap-Up (2 min)**: 
   - Key takeaways
   - Guest's parting advice
   - CTA (subscribe, rate, share)

Write in natural conversation style, with [Host] and [Guest] labels. Include [laughter], [pause], [emphasize] cues where natural.`,
    model: "GPT-4o",
    category: "写作",
    tags: ["播客", "脚本", "对话"],
  },
  {
    id: "sora-text-to-video",
    title: "Sora 文生视频提示词",
    description: "为 OpenAI Sora 设计高质量的视频生成提示词，包含场景、运镜和氛围描述。",
    content: `A [time of day] shot of [subject/scene].

Camera: [wide/medium/close-up] shot, [camera movement], [focal length].
Scene: [describe the environment in detail].
Action: [describe what happens, movements, interactions].
Lighting: [type of lighting, direction, quality of light].
Color: [color palette, dominant colors].
Mood: [emotional tone, atmosphere].
Texture: [surface qualities, material details].
Sound: [suggested audio ambiance].

Duration: [seconds].
Style: [photorealistic/animated/stylized].

The video should feel cinematic with smooth motion, realistic physics, and consistent lighting throughout.`,
    model: "Sora",
    category: "视频",
    tags: ["文生视频", "Sora", "OpenAI"],
  },
  {
    id: "claude-ux-review",
    title: "UX/UI 设计评审",
    description: "对界面设计进行全面评审，包含可用性、可访问性和视觉一致性。",
    content: `You are a senior UX/UI designer. Review this interface design and provide feedback.

Design: [describe or share design specs]
Target users: [user persona]
Platform: [web/mobile/tablet]

Please evaluate:

1. **Visual Hierarchy** (1-10)
   - Is the most important information prominent?
   - Are CTAs clear and actionable?

2. **Consistency** (1-10)
   - UI patterns and components consistent?
   - Spacing, typography, colors uniform?

3. **Accessibility** (1-10)
   - Color contrast sufficient?
   - Touch targets appropriate size?
   - Screen reader friendly?

4. **Usability** (1-10)
   - Navigation intuitive?
   - Error states handled?
   - Loading states present?

5. **Improvement Suggestions**
   - Top 3 quick wins
   - Top 3 strategic changes

Provide specific, actionable feedback for each area. Include before/after mockup suggestions where applicable.`,
    model: "Claude 4",
    category: "编程",
    tags: ["UX", "UI", "设计评审"],
  },
  {
    id: "deepseek-math-solver",
    title: "数学解题大师",
    description: "分步解析数学问题，从代数到微积分，提供详细推导过程。",
    content: `Solve the following math problem step by step.

Problem: [paste your math problem here]
Level: [high school / undergraduate / graduate]

For each step:
1. Explain the reasoning
2. Show the formula or theorem used
3. Perform the calculation
4. Verify the result

If there are multiple methods:
- Provide the most efficient approach
- Mention alternative methods briefly

Output format:
\`\`\`
**Method**: [approach name]
**Key Formula**: [relevant formula]

Step 1: [explanation]
[calculation]

Step 2: [explanation]
[calculation]

...

**Final Answer**: [clearly boxed answer]
**Verification**: [quick check that answer is correct]
\`\`\``,
    model: "DeepSeek-V4",
    category: "编程",
    tags: ["数学", "解题", "推理"],
  },
];

export const models = Array.from(new Set(prompts.map(p => p.model))).sort();
export const categories = Array.from(new Set(prompts.map(p => p.category))).sort();
