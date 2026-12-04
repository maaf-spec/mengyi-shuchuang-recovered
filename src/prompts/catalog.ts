import type { Ratio } from '../types';

export const ratios: Ratio[] = ['1:1', '3:4', '4:3', '9:16', '16:9'];

export const sceneOptions = [
  { id: 'studio', label: '专业影棚' },
  { id: 'home', label: '室内居家' },
  { id: 'outdoor', label: '户外自然' }
] as const;

export const flatlayModes = [
  { id: 'retouch', label: '原图服装精修' },
  { id: 'flatlay', label: '多角度平铺拍摄' },
  { id: '3d', label: '3D立体悬浮' },
  { id: 'atmosphere', label: '氛围实拍' }
] as const;

export const flatlay3dEffects = [
  { id: 'front_float', label: '正面立体悬浮' },
  { id: 'side_perspective', label: '侧角透视展示' },
  { id: 'back_volume', label: '背面立体呈现' },
  { id: 'tilt45', label: '斜45°专业展示' },
  { id: 'dynamic_air', label: '动感飘逸浮空' }
] as const;

export const flatlayAtmosphereMethods = [
  { id: 'hanging', label: '挂拍' },
  { id: 'flat', label: '平铺' }
] as const;

export const flatlayStyleOptions = [
  '小红书生活摆拍',
  'Instagram高级摆拍',
  '韩系杂志家居',
  '日系自然杂志',
  '法式复古公寓',
  '北欧极简陈列',
  '奶油温柔治愈',
  '多巴胺彩色',
  '美式复古童趣',
  '出行编辑',
  '户外露营机能',
  '海岛度假松弛',
  '运动机能潮拍',
  '高级极简',
  '糖果童趣陈列',
  '暗调胶片氛围',
  '电商精品静拍',
  '设计师工作室',
  '亲子空间生活方式',
  '节日礼盒仪式感'
] as const;

export const flatlayLightOptions = [
  '随机光线',
  '自然窗光',
  '清晨柔光',
  '午后斜阳',
  '阴天漫射光',
  '夕阳金色光',
  '高调明亮光',
  '低调暗光',
  '逆光轮廓光',
  '侧逆光',
  '顶部柔光'
] as const;

export const flatlayLampOptions = [
  '随机灯光',
  '柔光箱',
  '大面积强射灯',
  '环形灯',
  '条形轮廓灯',
  '柔光灯',
  '暖色台灯',
  '冷色影棚灯',
  '双灯夹光',
  '顶灯',
  '背景氛围灯'
] as const;

export const flatlayGridOptions = [
  { id: 'none', label: '不使用宫格' },
  { id: '4grid', label: '4宫格' },
  { id: '6grid', label: '6宫格' },
  { id: '9grid', label: '9宫格' }
] as const;

export const flatlayViews = [
  { id: 'front', label: '正面平铺' },
  { id: 'back', label: '背面平铺' },
  { id: 'collar', label: '领口细节' },
  { id: 'cuff', label: '袖口细节' },
  { id: 'hem', label: '下摆细节' },
  { id: 'print', label: '印花特写' },
  { id: 'fabric', label: '面料特写' }
] as const;

export const designerTasks = [
  { id: 'expand', label: '爆款延续设计' },
  { id: 'series', label: '系列设计' },
  { id: 'inspiration', label: '灵感设计' },
  { id: 'styling', label: '穿搭方案' },
  { id: 'linesketch', label: '线稿生成' },
  { id: 'fabric', label: '面料应用' },
  { id: 'trim', label: '辅料细节' },
  { id: 'extract11', label: '印花提取' },
  { id: 'extract4way', label: '四方连续' },
  { id: 'patternmaking', label: '制版图' }
] as const;

export const designer2Styles = [
  { id: 'baby_onesie', label: '连体款' },
  { id: 'baby_oblique', label: '斜襟系带连体款' },
  { id: 'baby_bodysuit', label: '一体式上衣' },
  { id: 'baby_set', label: '上衣 裤子套装' },
  { id: 'custom', label: '自定义' }
] as const;

export const designer2PatternVariants = [
  { id: 'no_pattern', label: '无图案', process: 'none' },
  { id: 'allover_print', label: '满印花', process: 'print', desc: '全幅覆盖印花' },
  { id: 'panel_print', label: '片印花', process: 'print', desc: '局部区域印花' },
  { id: 'cute_cartoon', label: '可爱卡通印花', process: 'print', desc: '卡通图案印花' },
  { id: 'animal', label: '动物印花', process: 'print', desc: '动物图案印花' },
  { id: 'floral', label: '花卉印花', process: 'print', desc: '花卉图案印花' },
  { id: 'geometric', label: '几何印花', process: 'print', desc: '几何图案印花' },
  { id: 'letter', label: '字母印花', process: 'print', desc: '字母图案印花' },
  { id: 'striped', label: '条纹印花', process: 'print', desc: '条纹图案印花' },
  { id: 'polka_dot', label: '波点印花', process: 'print', desc: '波点图案印花' },
  { id: 'embroidery_flat', label: '平面绣花', process: 'embroidery', desc: '平面刺绣图案' },
  { id: 'embroidery_3d', label: '立体绣花', process: 'embroidery', desc: '立体凸起刺绣' },
  { id: 'embroidery_applique', label: '贴布绣花', process: 'embroidery', desc: '贴布绣图案' },
  { id: 'appliques_patch', label: '布贴', process: 'appliques', desc: '布艺贴片装饰' },
  { id: 'appliques_sequins', label: '亮片', process: 'appliques', desc: '亮片装饰' },
  { id: 'appliques_bow', label: '蝴蝶结', process: 'appliques', desc: '蝴蝶结装饰' },
  { id: 'custom_pattern', label: '自定义图案', process: 'custom' }
] as const;

export const posterModes = [
  { id: 'smart', label: '智能海报' },
  { id: 'clone', label: '海报克隆' },
  { id: 'window', label: '橱窗展示' }
] as const;

export const detailStyles = [
  { name: '极简纯白高级感', desc: 'large white space, low saturation, luxury ecommerce feeling' },
  { name: '法式复古暖棕', desc: 'warm brown oil-painting tone, romantic vintage floral mood' },
  { name: '哑光黑金奢华感', desc: 'black background, gold typography, premium campaign feeling' },
  { name: '小红书真实种草', desc: 'lifestyle, natural light, persuasive social-commerce detail page' },
  { name: '运动科技功能感', desc: 'technical callouts, clean structure, performance-oriented layout' }
] as const;

export interface DetailPresetScreen {
  index: number;
  label: string;
  style: string;
  design: string;
  copywriting: string;
  layout: string;
  displayType: 'model' | 'product' | 'text' | 'graphic' | 'hero' | 'detail' | 'size' | 'styling' | 'brand';
  generationPrompt: string;
}

export interface DetailPreset {
  id: string;
  name: string;
  overallStyle: string;
  suitableCategories: string;
  screenCount: number;
  colorPalette: string;
  suggestedRefInfo: string;
  screens: DetailPresetScreen[];
}

export const detailPresets: DetailPreset[] = [
  {
    id: 'golden_field',
    name: '暖金田野风',
    overallStyle: '暖金奶油调·户外自然光·安全草地·诗意留白大排版',
    suitableCategories: '家居套装·上衣·裙装·轻薄外套·亲子出行',
    screenCount: 8,
    colorPalette: '暖金、米白、草绿、天蓝',
    suggestedRefInfo: '上传产品正反面·面料细节·模特穿着图·尺码表图',
    screens: [
      { index: 1, label: '首图 — 户外主视觉', style: '阳光暖金户外风，大面积自然光，安全草地场景', design: '品牌名+系列名在顶部居中，小号细体英文，留白充裕', copywriting: '品牌名 / 系列名 / 短tagline 1行', layout: '全幅模特图，文字叠加在上部留白区，底部小字注', displayType: 'model', generationPrompt: 'Composite detail page. TOP: apparel brand and collection title in thin elegant typography. MAIN: a model in a safe flat meadow setting wearing the exact product. Warm golden sunlight, soft background and natural posture. No unsafe props.' },
      { index: 2, label: '产品特写 — 面料质感', style: '极近距离面料特写，自然光斜射，展现垂感', design: '单图大占幅，一侧少量文字说明', copywriting: '面料名称 + 2-3行面料特点描述', layout: '图占2/3，文字在右侧或下方小块', displayType: 'product', generationPrompt: 'Composite detail page. LEFT 2/3: extreme macro close-up of fabric texture from the reference product, raking side light showing drape and weave. RIGHT 1/3: fabric info text block — "面料" heading, material description. Clean off-white background. Minimal typography.' },
      { index: 3, label: '多角度展示 — 两图左右', style: '简洁双图对比，左全身右细节', design: '两图均等分割，中间细线隔断，各附小标', copywriting: '正面穿着 / 背面或侧面细节', layout: '2列等宽，各占50%宽度', displayType: 'model', generationPrompt: 'Composite detail page split into two halves. LEFT: frontal wearing view of the model in a safe outdoor setting. RIGHT: side or back garment detail. Same model and exact product, warm cream background.' },
      { index: 4, label: '设计说明 — 图文混排', style: '图文均衡，暖调背景，温柔可信', design: '大图上方，产品亮点3点并排图标+描述', copywriting: '柔软包边 / 易穿脱 / 活动余量等可见亮点', layout: '上方40%为模特穿着图，下方3列图标+文字', displayType: 'model', generationPrompt: 'Composite detail page. TOP 40%: model wearing photo. BOTTOM 60%: three visible garment feature callouts such as soft binding, easy closure and movement allowance. Avoid unverified safety or material claims.' },
      { index: 5, label: '产品信息 — 商品规格表', style: '信息化设计，简洁表格，专业可信', design: 'Section heading + 规范表格，灰边线，交替行色', copywriting: '商品信息表：货号/面料/颜色/版型/季节 各项', layout: '全文字+表格，无主体图片', displayType: 'graphic', generationPrompt: 'Composite detail page — pure information graphic. Section header "商品信息". Below: formatted specs table with rows: 货号、面料成分、颜色、版型 etc. Clean white background, minimal professional design.' },
      { index: 6, label: '尺码 — 完整规格', style: '专业尺码对照，中性简洁', design: '量衣示意图 + 身高/体重/衣长/胸宽表', copywriting: '尺码 59/66/73/80/90；以用户实测数据为准', layout: '上半量衣示意图，下半尺码表', displayType: 'graphic', generationPrompt: 'Composite apparel size guide. Use only supplied measurements. Columns: 尺码(59/66/73/80/90), 建议身高, 建议体重, 衣长, 胸宽. Add a garment measurement diagram and a clear note that size selection should follow the supplied measurements.' },
      { index: 7, label: '模特展示 — 多场景', style: '户外多场景，亲子生活化，自然真实', design: '2-3图纵向排布，各配场景小标', copywriting: '居家休闲 / 公园慢走 / 亲子出行', layout: '纵向连续3图，每图下有1-2行文字', displayType: 'model', generationPrompt: 'Composite detail page with three safe lifestyle images of the model wearing the same product: home, flat park lawn and family outing. Keep every pose natural and relaxed.' },
      { index: 8, label: '品牌结尾 — 品牌故事', style: '温柔叙述，品牌调性收尾，文字为主', design: '大logo居中，段落文字+一张氛围图', copywriting: '品牌理念3-4行 + 客服联系方式 + 品牌tagline', layout: '上方品牌logo，中间文字段落，下方氛围场景图', displayType: 'graphic', generationPrompt: 'Composite detail page — brand closing screen. TOP: brand name in elegant display typography centered. MIDDLE: 3 short paragraphs in small Chinese text — brand story, customer service note. BOTTOM: wide atmospheric outdoor lifestyle photograph. Warm tones, trustworthy.' }
    ]
  },
  {
    id: 'army_green_college',
    name: '童趣复古学院风',
    overallStyle: '军绿卡其·复古童趣·亲子学院感·多色款对比',
    suitableCategories: '卫衣·夹克·外套·休闲套装',
    screenCount: 7,
    colorPalette: '军绿、卡其、薰衣草紫、米白',
    suggestedRefInfo: '上传产品多色款图·背面图·细节图·尺码面料信息图',
    screens: [
      { index: 1, label: '首图 — 多色款展示', style: '复古童趣海报感，多色款，充满活力', design: '品牌名居中，撞色文字，复古字体', copywriting: '品牌名 + 学院系列 + 年份 + 口号', layout: '模特/产品拼贴，文字散点式叠加，版面饱满', displayType: 'model', generationPrompt: 'Composite apparel opening poster. Two or three models wearing different color variants of the exact product in natural seated or standing poses. Vintage Americana feeling, earthy army green, khaki, lavender and cream.' },
      { index: 2, label: '产品详情 — 图文说明', style: '复古卡通感，手写体混合，活泼排版', design: '产品特写 + 手写体英文标注 + 圆形装饰', copywriting: '产品名 + 3-4个特点标注（手写风格）', layout: '图占60%，文字标注从图片引线散出', displayType: 'product', generationPrompt: 'Composite detail page. MAIN CENTER: close-up product photo. AROUND IT: 3-4 callout labels connected by thin lines — handwritten-style text. Retro style decorative circles/stamps. Off-white paper texture background.' },
      { index: 3, label: '尺码 — 标准尺码表', style: '复古打字机风格，表格感强', design: '黑白灰信息表，复古打字机字体', copywriting: '尺码 66/73/80/90/100 对应身高、体重和衣长', layout: '两列信息块并排：商品实测 + 选码提示', displayType: 'graphic', generationPrompt: 'Composite size guide. LEFT: supplied garment measurements for sizes 66/73/80/90/100. RIGHT: suggested height and weight reference plus fit note. Never invent numbers.' },
      { index: 4, label: '面料信息 — 纹理特写', style: '工艺感面料展示，文字信息详实', design: '面料质感特写 + 已确认信息块 + icon图标', copywriting: '可见纹理与工艺；成分/洗护/产地仅按用户或洗标已确认信息填写', layout: '左侧大面料图，右侧文字信息框', displayType: 'product', generationPrompt: 'Composite detail page. LEFT HALF: macro close-up of the reference fabric or knit texture. RIGHT HALF: factual fabric info card. Show composition, washing instructions or origin only when explicitly supplied by the user or a readable label; otherwise describe visible texture and omit specific values. Retro americana style, earthy tones.' },
      { index: 5, label: '模特展示 — 多动态', style: '活泼自然，亲子街拍感，真实穿着', design: '多图动作展示，不规则排列', copywriting: '坐姿 / 休闲 / 慢走等生活场景', layout: '2-3张模特图不规则拼组，各带短文字', displayType: 'model', generationPrompt: 'Composite detail page with 2-3 photos of the model in a lively asymmetric layout: seated, standing or slow walking. Same product, safe surroundings, natural poses.' },
      { index: 6, label: '买家须知 — 三段政策', style: '信息清晰，复古排版，权威可信', design: '三段标题+内容，复古边框装饰', copywriting: '关于快递 / 关于售后 / 关于色差 各2-3行', layout: '三段纵排，各有粗体标题，细体内容，边框装饰', displayType: 'text', generationPrompt: 'Composite detail page — policy information screen. THREE sections: "关于快递" shipping text, "关于售后" return policy, "关于色差" color difference note. Each has bold Chinese heading. Retro vintage border decoration.' },
      { index: 7, label: '品牌结语 — 展示收尾', style: '复古海报结尾，品牌log特写', design: '品牌印章感logo + 氛围图', copywriting: '品牌名 + 年份 + 官方语句', layout: '大图打底，文字叠加居中，印章感排版', displayType: 'model', generationPrompt: 'Composite detail page — closing brand screen. Background: large atmospheric lifestyle photo. Centered: brand name in bold vintage display font + year. Small stamp seal element. Vintage americana poster aesthetic.' }
    ]
  },
  {
    id: 'wool_oriental_minimal',
    name: '针织东方简雅',
    overallStyle: '橄榄深绿·暖棕简雅·柔软针织·温暖气质',
    suitableCategories: '毛衫·针织开衫·秋冬外套·针织套装',
    screenCount: 8,
    colorPalette: '橄榄绿、深棕、米白、暖灰',
    suggestedRefInfo: '上传产品正反面·面料成分标签图·模特穿着图·尺码表',
    screens: [
      { index: 1, label: '首图 — 圆领针织全身', style: '极简东方气质，自然光棚拍，留白雅致', design: '品牌名+系列名左上角，英文+中文双行', copywriting: 'Brand Name / Knit / 产品中文名', layout: '全幅模特图，文字左上角小标', displayType: 'model', generationPrompt: 'Composite knitwear detail page opener. MAIN: a model on a clean neutral background wearing the exact product, natural relaxed pose and soft studio light. Thin bilingual brand typography, minimal Eastern aesthetic.' },
      { index: 2, label: '产品亮点 — 图文说明三点', style: '温柔排版，亮点callout', design: '大图+右侧文字框，三行亮点各一个·符号', copywriting: '产品中文名 + 领口/开合/活动余量等可见亮点', layout: '左图右文，图占60%', displayType: 'model', generationPrompt: 'Composite detail page. LEFT: model wearing photo. RIGHT: product name and three visible feature callouts for neckline, closure and movement allowance. Do not invent fiber or safety claims.' },
      { index: 3, label: '面料特写 — 质感大图', style: '极近距离纹理特写', design: '单张超大面料特写，文字极简', copywriting: '可见面料纹理 + 已确认材质说明一行；未确认则注明以洗标为准', layout: '全幅面料图，底部小字说明', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro close-up of the exact visible fabric texture from the reference product. Bottom overlay: a minimal Chinese texture description. Never label it wool, cashmere or any specific fiber unless that fact is explicitly supplied by the user or a readable label.' },
      { index: 4, label: '尺码 — 规格表', style: '专业尺码表，简洁清晰', design: '商品信息 + 尺码与实测数据', copywriting: '尺码 59/66/73/80/90；身高/体重仅供参考', layout: '上方产品信息栏，下方尺码表', displayType: 'graphic', generationPrompt: 'Composite apparel product information and size guide. Use supplied size 59/66/73/80/90 measurements with height, weight, garment length and chest width. Never invent values.' },
      { index: 5, label: '多角度 — 系列展示', style: '棚拍多角度，全身+特写', design: '2-3图排列，各带角度说明文字', copywriting: '各图标注：正面/局部/背面', layout: '3图纵排或2+1 grid', displayType: 'model', generationPrompt: 'Composite detail page. Three photos of the model: frontal wearing view, garment detail and side/back view. Clean neutral studio backdrop, same model and exact product.' },
      { index: 6, label: '细节特写 — 领口+袖口', style: '工艺细节展示，精工感', design: '两个并排细节图，各带说明文字', copywriting: '圆领/包边设计 / 罗纹袖口', layout: '左右各占50%，各有标题描述', displayType: 'product', generationPrompt: 'Composite detail page split into two halves. LEFT: macro neckline and soft binding detail. RIGHT: cuff or hem ribbing detail. Use concise Chinese captions and only visible facts.' },
      { index: 7, label: '搭配建议 — 生活场景', style: '搭配建议图文，生活化穿着', design: '模特穿着图+场景说明块', copywriting: '居家保暖 / 亲子出行 / 换季叠穿', layout: '上方模特穿着图，下方搭配描述', displayType: 'model', generationPrompt: 'Composite detail page. UPPER: the model wearing the knitwear in a comfortable home or family outing scene. LOWER: Chinese layering and seasonal scene suggestions.' },
      { index: 8, label: '买家须知 — 完整政策', style: '信息页，简洁排版', design: '三段政策文字 + 品牌故事一句', copywriting: '关于品质保证 / 发货时效 / 售后服务', layout: '三段结构，各有加粗标题', displayType: 'text', generationPrompt: 'Composite detail page — buyer information. THREE policy sections: "品质保证", "发货时效", "售后服务". Each with bold heading and 2-3 line body. Bottom: small brand signature. Clean minimal design.' }
    ]
  },
  {
    id: 'baby_base_layer_safe',
    name: '贴身衣安心说明',
    overallStyle: '奶油米白·柔和洁净·结构标注·贴身细节展示',
    suitableCategories: '保暖内衣·家居服·打底衣·贴身套装',
    screenCount: 7,
    colorPalette: '奶白、浅杏、浅粉、浅蓝、豆绿',
    suggestedRefInfo: '上传产品正反面·开合/纽扣细节·洗标吊牌·实测尺码·多色款图',
    screens: [
      { index: 1, label: '首图 — 贴身衣结构主图', style: '柔和洁净，标注清晰，专业可信', design: '产品大图居中，周围引线标注可见结构', copywriting: '产品名 + 领口/包边/开合/纽扣等可见细节', layout: '产品居中偏大，结构标注散布四周', displayType: 'product', generationPrompt: 'Composite apparel detail page opener. Center: exact base-layer garment flat lay. Callouts point to visible neckline, soft binding, side opening, closures and seams. Use factual Chinese labels only; no unverified medical or absolute safety claims.' },
      { index: 2, label: '模特展示 — 穿着姿势', style: '柔和自然，多角度展示', design: '平躺/侧卧或自然坐姿图', copywriting: '穿着效果 + 活动余量 + 版型参考', layout: '3图横排，各写明姿势与展示重点', displayType: 'model', generationPrompt: 'Composite detail page with 2-3 natural views of the model wearing the exact product in relaxed lying, seated or standing poses. Soft stable surface and no loose props.' },
      { index: 3, label: '贴身细节 — 信息卡', style: '柔和信息图，重点清楚', design: '图标+文字网格', copywriting: '领口包边、前襟开合、缝线、活动余量等可见信息', layout: '2x2网格布局', displayType: 'graphic', generationPrompt: 'Composite apparel feature grid. Four factual cards for neckline binding, front opening, seam finish and movement allowance. Mark material composition or functional claims as pending unless supported by a real label.' },
      { index: 4, label: '产品细节 — 结构标注图', style: '产品正反面，结构标注详细', design: '产品平铺+结构线段标注', copywriting: '各部位：领口/肩部或侧开/袖口/纽扣/包边', layout: '产品居中，四周均匀分布标注文字', displayType: 'product', generationPrompt: 'Composite garment specification diagram. Center: front and back flat lay. Callouts: neckline, shoulder or side opening, cuffs, closures, binding and seams. Preserve exact closure count and placement.' },
      { index: 5, label: '颜色款式 — 多色展示', style: '多色并列，清洁简单', design: '每色一个小图，下方色名', copywriting: '每色的色名', layout: '横排多色小图，每图下方色名文字', displayType: 'product', generationPrompt: 'Composite detail page. SECTION HEADER: "颜色选择". Main: 3-4 product photos in horizontal row, each in a different color. Clean white background, identical angles. Color name label below each.' },
      { index: 6, label: '尺码 — 测量指南', style: '量衣教程，专业清晰', design: '服装测量示意图 + 尺码表', copywriting: '尺码52/59/66/73；身高/体重与衣长仅按实测填写', layout: '上方量衣图，下方完整尺码表', displayType: 'graphic', generationPrompt: 'Composite apparel size guide. Top: garment measurement diagram. Middle: supplied size 52/59/66/73 table with height, weight, garment length and chest width. Bottom: fit advice; never invent data.' },
      { index: 7, label: '洗护与购买须知', style: '专业须知，建立家庭信任', design: '洗护/色差/尺码/售后四段信息', copywriting: '按洗标洗护 / 深浅分洗 / 尺码咨询 / 售后说明', layout: '上方信息卡，下方品牌收尾图', displayType: 'text', generationPrompt: 'Composite apparel care and buyer information. Sections: wash-label care, color difference, size consultation and after-sales. Do not claim antibacterial, therapy, sleep improvement or absolute safety without proof.' }
    ]
  },
  {
    id: 'baby_street_play',
    name: '活力街头',
    overallStyle: '炭灰高对比·童趣街头·品牌标识清楚·多款式陈列',
    suitableCategories: '外套·夹克·卫衣·裤装·运动套装',
    screenCount: 7,
    colorPalette: '黑、炭灰、米白、卡其',
    suggestedRefInfo: '上传产品正面·背面·侧面图·不同色款·模特穿搭图',
    screens: [
      { index: 1, label: '首图 — 街头海报', style: '炭灰背景高对比童趣海报', design: '品牌名居中大字，模特主视觉大幅', copywriting: '品牌名 + 活力系列 + 年份', layout: '全幅模特暗调图，品牌名中上区叠加', displayType: 'model', generationPrompt: 'Composite streetwear detail page. Dark charcoal clean background, the model wearing the exact product in a natural standing or seated pose. Strong contrast with playful premium typography.' },
      { index: 2, label: '系列展示 — 多款横排', style: '多款陈列，系列感强', design: '品牌名+款式信息在上，下方多款陈列', copywriting: '品牌名 + 系列名 + 场景简述', layout: '上方品牌区，下方3-4款横排', displayType: 'model', generationPrompt: 'Composite apparel collection page. Top: Chinese brand header. Below: 3-4 model or product views with different variants. Same charcoal and cream palette.' },
      { index: 3, label: '主款展示 — 全身图', style: '暗调大图展示，服装主体清楚', design: '全幅单图，白字标注款式名', copywriting: '款式名+颜色+场景一行', layout: '全幅模特图，底部文字条', displayType: 'model', generationPrompt: 'Composite detail page. Full-bleed photo of the model on a dark clean background, wearing the exact product in a natural pose. Bottom strip: product name, color and scene.' },
      { index: 4, label: '细节展示 — 局部特写', style: '工艺品质特写，暗调细节感', design: '2-3个细节特写，各带简洁标注', copywriting: '各细节标题：工艺/面料/五金等', layout: '2图横排，各带简短标注', displayType: 'product', generationPrompt: 'Composite detail page. TWO or THREE large macro close-up photos: 1) fabric texture/weave detail, 2) seam/zipper/hardware detail, 3) label/branding tag. Each dramatic. Caption text below each in minimal font. Dark moody aesthetic.' },
      { index: 5, label: '搭配展示 — 全套穿着', style: '整体搭配展示，活动余量清楚', design: '模特全身图，搭配单品标注', copywriting: '上衣/裤装/外套搭配与场景', layout: '模特全身图，圆点+线标注各单品', displayType: 'model', generationPrompt: 'Composite detail page. Main: the model wearing the exact hero product. Callouts identify the top, pants and outerwear. Natural pose and styling.' },
      { index: 6, label: '尺码+规格', style: '专业信息页，黑白对比', design: '商品信息+尺码表，暗色设计', copywriting: '产品信息 + 尺码73/80/90/100实测表', layout: '上方产品信息，下方尺码表', displayType: 'graphic', generationPrompt: 'Composite apparel specification screen. Product information plus supplied size 73/80/90/100 table with height, weight, garment length and chest width. Never invent measurements.' },
      { index: 7, label: '品牌结语 — 活力收尾', style: '街头品牌收尾', design: '品牌印章+年份+亲子氛围大图', copywriting: '品牌官方语 + 年份 + 下一季预告', layout: '大氛围图+文字叠加，印章感排版', displayType: 'model', generationPrompt: 'Composite apparel closing screen. Large family lifestyle background with the model. Centered brand name, year and warm closing tagline. Premium playful street style.' }
    ]
  },
  {
    id: 'warm_fleece_home',
    name: '保暖套装·暖绒家居',
    overallStyle: '奶油暖绒·居家暖光·信息图排版·一屏一卖点（屏序：首屏承接→痛点→机制→利益→穿法→场景→信任→收尾）',
    suitableCategories: '保暖内衣套装·加绒家居服·秋冬打底套装（淘宝/1688）',
    screenCount: 8,
    colorPalette: '主色 奶白/米色 70% · 辅色 焦糖棕 25% · 点缀 深咖 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·面料特写·模特上身图·已确认材质信息·实测尺码数据',
    screens: [
      { index: 1, label: '首屏 — 暖绒主视觉（承接主图）', style: '暖光居家，模特穿套装坐在床边，温馨治愈', design: '首图结构：产品+文案+细节；顶部大标题1句核心卖点，右下角小幅面料细节窗', copywriting: '核心卖点 1 句（只讲1个主表达）+ 已确认数字卖点 1 个（阿拉伯数字，来自真实参数）', layout: '全幅模特图，标题在上部留白区，细节窗在右下', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen. FIRST-IMAGE STRUCTURE: product + copy + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, high contrast, product occupying at least 40% of the frame. MAIN: a model wearing the exact thermal set, seated on a bed edge in a warm-lit home, headline in the upper whitespace, small fabric macro inset at lower right.' },
      { index: 2, label: '痛点 — 怕冷场景', style: '共鸣感场景，冷暖对比（窗边冷调与室内暖调）', design: '上半冷调场景图，下半痛点短句3条', copywriting: '痛点短句 3 条（起床冷/手脚凉/普通内衣钻风，只写感受不写疗效）', layout: '上图下文，文字区占40%', displayType: 'model', generationPrompt: 'Composite detail page — pain point screen. TOP: the model in the exact product near a frosty window at dawn, cool blue-grey light outside, warm light inside. BOTTOM: three short Chinese pain-point lines about morning chill and cold drafts. Relatable mood, no medical or therapeutic claims.' },
      { index: 3, label: '机制 — 保暖结构示意', style: '结构剖面信息图，线条图标，讲解感', design: '面料层结构剖面图 + 3个机制标注点', copywriting: '结构标注：表层/绒层/贴身层（以产品真实结构为准，不虚构层数）', layout: '中央剖面示意图，标注线引向四周说明', displayType: 'graphic', generationPrompt: 'E-commerce infographic mechanism screen. Center: a clean layered-structure diagram of the actual garment fabric (surface layer, fleece layer, skin-side layer — only layers the real product has). Thin-line callouts explain how the structure traps warmth. Describe structure only; never invent thickness, weight or temperature numbers.' },
      { index: 4, label: '利益 — 核心卖点×3', style: '图标信息图，一屏一主题，卖点并列', design: '3个图标+标题+1行说明，横排均分', copywriting: '卖点 3 条（只写可见/已确认事实：如绒面触感/领口版型/弹力余量）', layout: '三列等宽图标卡，奶白底', displayType: 'graphic', generationPrompt: 'E-commerce infographic benefits screen. Three equal icon cards in a row, each with a short Chinese title and one factual line — fleece touch, neckline fit, stretch allowance (only visible or user-confirmed facts). Cream background, thin-line icons, generous whitespace.' },
      { index: 5, label: '穿法 — 叠穿步骤', style: '步骤信息图，1-2-3分步清楚', design: '3步横排：打底/单穿/叠穿外套，各1图1句', copywriting: '步骤短句 3 条（怎么穿/怎么搭，只写穿法）', layout: '三步等宽排列，箭头连接', displayType: 'product', generationPrompt: 'Composite detail page — how-to-wear steps screen. Three steps with arrows: worn as a base layer, worn alone at home, layered under a coat. Same product and model across steps, one short Chinese caption per step.' },
      { index: 6, label: '场景 — 居家多场景', style: '生活化三场景，暖光统一', design: '3图纵排：卧室晨起/客厅休闲/书桌夜读', copywriting: '场景小标 3 个 + 每场1行短句', layout: '纵向3图连续排布', displayType: 'model', generationPrompt: 'Composite detail page with three warm home scenes of the model wearing the exact set: waking up in the bedroom, relaxing in the living room, reading at a desk at night. Consistent warm lighting and palette across all three.' },
      { index: 7, label: '信任 — 面料与洗标', style: '细节特写+信息卡，可信克制', design: '左面料微距图，右信息卡（材质/洗护/售后口径）', copywriting: '材质以已确认信息为准；洗护按洗标；售后按店铺已确认政策', layout: '左右分栏，图60%文40%', displayType: 'product', generationPrompt: 'Composite detail page — trust screen. LEFT: macro close-up of the fleece fabric texture from the reference product. RIGHT: factual info card — fabric composition ONLY when confirmed by the user or a readable wash label, otherwise write 以已确认材质为准; care instructions follow the wash label; after-sales follows the shop confirmed policy. No invented certifications.' },
      { index: 8, label: '尺码 — 选码指南+收尾', style: '清晰表格+行动收尾', design: '上方尺码表，下方1句收尾主张+品牌小标', copywriting: '尺码表按用户提供的实测数据填入；收尾句 1 句', layout: '表格占60%，收尾区占40%', displayType: 'graphic', generationPrompt: 'Composite apparel size guide and closing screen. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the table structure with blank cells and never invent numbers. Below: one short closing line and a small brand mark.' }
    ]
  },
  {
    id: 'gift_box_premium',
    name: '盒装礼盒·尊享版',
    overallStyle: '深色礼盒·香槟金点缀·仪式感陈列·送礼场景（京东/淘宝盒装专用）',
    suitableCategories: '盒装保暖套装·礼盒装家居服·节日送礼款（京东/淘宝）',
    screenCount: 8,
    colorPalette: '主色 深墨绿/藏青 70% · 辅色 米白 25% · 点缀 香槟金 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传礼盒外观·盒内陈列·产品正反面·面料特写·品牌Logo',
    screens: [
      { index: 1, label: '首屏 — 礼盒主视觉（承接主图）', style: '深色高级感，礼盒居中，低角度英雄式构图，柔和轮廓光', design: '首图结构：产品+文案；礼盒大幅居中，上方品牌名+1句送礼主张', copywriting: '品牌名 + 送礼主张 1 句 + 已确认数字卖点 1 个（阿拉伯数字，来自真实参数）', layout: '礼盒占幅≥40%，文字在上部深色留白区', displayType: 'product', generationPrompt: 'E-commerce infographic opening screen. FIRST-IMAGE STRUCTURE: product + copy. CONSISTENCY: this first screen must continue the product main image — same gift box, same product colorway, same single core claim; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, champagne-gold on deep green for high contrast, the gift box occupying at least 40% of the frame. MAIN: low-angle hero shot of the exact gift box on a dark surface, soft rim light and gentle golden glow, brand name and one gifting headline above.' },
      { index: 2, label: '开箱 — 开箱流程', style: '仪式感分步，3步开箱', design: '3步横排：开盒/揭衬纸/见产品，各1图1句', copywriting: '开箱步骤短句 3 条（只写真实包装结构）', layout: '三步等宽，细金线分隔', displayType: 'product', generationPrompt: 'Composite detail page — unboxing sequence in three steps: opening the lid, lifting the tissue lining, revealing the folded garment set inside. Only the real packaging structure of the reference product; deep green and gold palette, soft directional light.' },
      { index: 3, label: '陈列 — 盒内陈列', style: '俯拍陈列，整齐高级', design: '正上方俯视盒内全貌，旁附内容物清单', copywriting: '盒内清单（按真实包装内容逐项列，不增减）', layout: '俯拍图占70%，清单在右侧', displayType: 'product', generationPrompt: 'Composite detail page. Directly overhead flat lay of the opened gift box showing the exact contents as packed. Right side: a contents list naming only what is actually inside the box. Crisp shadows, premium spacing.' },
      { index: 4, label: '送礼 — 送礼场景', style: '节日氛围，双手递礼，生活化', design: '人物手部递出礼盒，背景节日暖光虚化', copywriting: '送礼场景短句 1-2 句（送长辈/送家人，只写场景不写功效）', layout: '全幅场景图，文字在下方深色条', displayType: 'model', generationPrompt: 'Composite detail page. Warm festival scene: hands presenting the exact gift box to an elder family member, soft bokeh warm lights behind. Bottom dark strip with one short Chinese gifting line. Natural, respectful, no exaggerated luxury props.' },
      { index: 5, label: '细节 — 面料与工艺', style: '微距特写，金色细线标注', design: '2图并排：面料纹理/领口工艺，各带标注', copywriting: '细节标注（只写可见工艺：走线/包边/纽扣）', layout: '左右各50%，标注在图下方', displayType: 'product', generationPrompt: 'Composite detail page split in two. LEFT: macro of the fabric texture from the reference product. RIGHT: macro of neckline binding and stitching. Thin gold caption lines under each; state composition only when confirmed by the user or a readable label.' },
      { index: 6, label: '信任 — 品质承诺', style: '信息卡式承诺，克制可信', design: '3张承诺卡：质检/退换/包装防护（按店铺已确认政策）', copywriting: '承诺条目按已确认政策填写，不编造认证与时效数字', layout: '三卡横排，深底金字', displayType: 'graphic', generationPrompt: 'E-commerce infographic trust screen. Three promise cards on a deep green background with gold headings: quality inspection, returns, protective packaging — wording strictly follows the shop confirmed policies; never invent certifications, inspection numbers or delivery times.' },
      { index: 7, label: '尺码 — 规格表', style: '深色信息表，金线框', design: '尺码表+选码提示，表格结构占位', copywriting: '尺码表按用户提供的实测数据填入，不编造数值', layout: '全幅表格，下方1行选码提示', displayType: 'graphic', generationPrompt: 'Composite apparel size guide on a dark background with thin gold rules. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers.' },
      { index: 8, label: '收尾 — 品牌与贺卡', style: '品牌收尾，贺卡元素点缀', design: '品牌名居中，贺卡小图在侧，1句品牌主张', copywriting: '品牌主张 1 句 + 贺卡文案位（留空供用户填写）', layout: '文字居中，氛围图打底', displayType: 'graphic', generationPrompt: 'Composite detail page — brand closing screen. Centered brand name in elegant gold typography over a soft dark scene of the gift box, one short brand line, and a blank greeting-card area left empty for the buyer message. No extra text.' }
    ]
  },
  {
    id: 'summer_cool_set',
    name: '夏季套装·清凉冰感',
    overallStyle: '冰蓝薄荷·清爽通透·夏日居家·卖点信息图（拼多多/淘宝）',
    suitableCategories: '夏季短袖短裤套装·冰丝家居服·大码宽松夏款（拼多多/淘宝）',
    screenCount: 8,
    colorPalette: '主色 冰白/浅蓝 70% · 辅色 薄荷绿 25% · 点缀 深蓝 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·面料特写·多色款图·模特上身图·实测尺码数据',
    screens: [
      { index: 1, label: '首屏 — 清凉主视觉（承接主图）', style: '明亮夏日，模特穿套装在明亮客厅，清爽感', design: '首图结构：产品+文案+细节；大标题1句清凉主张，角落面料微距小窗', copywriting: '核心卖点 1 句 + 已确认数字卖点 1 个（阿拉伯数字，来自真实参数）', layout: '全幅模特图，标题在上方浅色区，细节窗右下', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen. FIRST-IMAGE STRUCTURE: product + copy + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, deep blue on pale blue for high contrast, product occupying at least 40% of the frame. MAIN: a model wearing the exact summer short-sleeve and shorts set in a bright living room, airy daylight, small fabric macro inset at lower right.' },
      { index: 2, label: '痛点 — 闷热黏腻', style: '夏日共鸣场景，闷热午后', design: '场景图+痛点短句3条', copywriting: '痛点短句 3 条（黏身/闷汗/睡不安稳，只写感受）', layout: '上图下文', displayType: 'model', generationPrompt: 'Composite detail page — pain point screen. The model in the exact set on a sofa on a hot afternoon, fan and iced drink nearby, slightly restless mood. Below: three short Chinese lines about sticky, stuffy summer discomfort. Feelings only, no medical claims.' },
      { index: 3, label: '机制 — 透气结构示意', style: '清爽信息图，气流线条示意', design: '面料结构/网眼示意 + 气流走向标注', copywriting: '结构标注（以产品真实织法/网眼为准，凉感功能只写已确认口径）', layout: '中央示意图，标注四周分布', displayType: 'graphic', generationPrompt: 'E-commerce infographic mechanism screen. A clean diagram of the actual fabric structure or mesh zones of the reference product with soft airflow lines. Describe only the visible structure; any cooling or quick-dry function wording must follow the user-confirmed description exactly — never invent performance data.' },
      { index: 4, label: '利益 — 核心卖点×3', style: '清爽图标卡，一屏一主题', design: '3个图标卡横排：触感/版型/易打理（以真实卖点为准）', copywriting: '卖点 3 条（只写可见/已确认事实）', layout: '三列等宽，冰白底', displayType: 'graphic', generationPrompt: 'E-commerce infographic benefits screen. Three equal icon cards: hand-feel, relaxed fit, easy care — each one short Chinese title plus one factual line, only visible or user-confirmed facts. Pale blue background, thin-line icons, generous whitespace.' },
      { index: 5, label: '细节 — 面料与做工', style: '微距特写，清爽光线', design: '2图并排：面料纹理/领口袖口工艺', copywriting: '细节标注（领口/袖口/裤脚/走线，只写可见项）', layout: '左右各50%', displayType: 'product', generationPrompt: 'Composite detail page split in two. LEFT: macro of the fabric texture or mesh from the reference product in bright daylight. RIGHT: neckline, cuff and shorts-hem finishing details. Concise Chinese captions, visible facts only; composition only when confirmed by the user or a readable label.' },
      { index: 6, label: '场景 — 夏日多场景', style: '明亮生活化，3场景统一色调', design: '3图纵排：客厅午休/阳台晨光/夏夜卧室', copywriting: '场景小标 3 个 + 每场1行短句', layout: '纵向3图连续排布', displayType: 'model', generationPrompt: 'Composite detail page with three bright summer scenes of the model wearing the exact set: afternoon rest in the living room, morning light on the balcony, winding down in the bedroom at night. Consistent pale blue and mint palette.' },
      { index: 7, label: '多色 — 颜色款式展示', style: '多色并列，清爽干净', design: '每色1小图横排，下方色名', copywriting: '各颜色名称（按真实款色填写）', layout: '横排多色小图，冰白底', displayType: 'product', generationPrompt: 'Composite detail page. SECTION HEADER: "颜色选择". A horizontal row of the exact set in each real colorway, identical angle and lighting, pale background, color name under each. Do not invent colorways that do not exist.' },
      { index: 8, label: '尺码 — 选码与洗护收尾', style: '清晰表格+洗护小贴士', design: '上方尺码表，下方洗护3条', copywriting: '尺码表按用户提供的实测数据填入；洗护按洗标', layout: '表格占55%，贴士区占45%', displayType: 'graphic', generationPrompt: 'Composite apparel size guide and care screen. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells and never invent numbers. Below: three care tips strictly following the wash label.' }
    ]
  },
  {
    id: 'xhs_homewear_seed',
    name: '家居服·小红书种草风',
    overallStyle: '小红书种草·9:16竖版·真实生活感·封面式首屏·手写感标题点缀',
    suitableCategories: '家居服套装·睡衣套装·夏冬居家款（小红书）',
    screenCount: 8,
    colorPalette: '主色 奶油白 70% · 辅色 燕麦/浅咖 25% · 点缀 陶土橘 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·模特生活照风格参考·面料特写·多色款图',
    screens: [
      { index: 1, label: '首屏 — 种草封面（承接主图）', style: '9:16竖版封面，居家角落自然光，像博主随手拍的高级版', design: '首图结构：产品+文案；顶部大字标题1句种草主张，模特居家生活图打底', copywriting: '种草标题 1 句（口语化、只讲1个主表达）+ 小字副标 1 行', layout: '全幅9:16生活图，标题在顶部，人物居中偏下', displayType: 'model', generationPrompt: 'Xiaohongshu-style cover screen, vertical 9:16. FIRST-IMAGE STRUCTURE: product + copy. CONSISTENCY: this cover must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the cover headline must stay fully readable when the image is scaled down to 200px wide — large bold rounded sans-serif headline about 1/6 to 1/8 of the image height, dark brown on cream for high contrast, product occupying at least 40% of the frame. MAIN: a model wearing the exact homewear set in a cozy home corner with soft window light, relaxed candid lifestyle feel, headline across the top.' },
      { index: 2, label: '日常 — 晨起生活片段', style: '生活气息，晨光卧室，真实不摆拍', design: '全幅生活图+手写感小字1句', copywriting: '日常短句 1 句（晨起场景感受）', layout: '全幅图，文字在左下角', displayType: 'model', generationPrompt: 'Composite detail page, vertical lifestyle photo. The model in the exact homewear set stretching by the bed in morning window light, candid unposed feel. One short handwritten-style Chinese line at lower left. Warm cream palette.' },
      { index: 3, label: '上身 — 对镜自拍风', style: '对镜自拍视角，居家全身镜', design: '镜面全身图，旁注版型小字', copywriting: '版型短句 1-2 条（宽松度/垂感，只写可见感受）', layout: '镜面图居中，文字在右侧竖排小字', displayType: 'model', generationPrompt: 'Composite detail page. Mirror-selfie style full-body photo of the model wearing the exact set in a bright home entryway, phone in hand, natural relaxed pose showing the real drape and relaxed fit. Small vertical Chinese caption on the right about fit — visible impressions only.' },
      { index: 4, label: '触感 — 面料亲肤特写', style: '近距离触感特写，手部轻抚面料', design: '面料微距+手部动作，1句触感描述', copywriting: '触感短句 1 句（以真实面料手感为准，不编成分）', layout: '全幅特写，文字在底部', displayType: 'product', generationPrompt: 'Composite detail page. Macro close-up of the fabric from the reference product with a hand gently pressing the surface to show softness and drape. One short Chinese line at the bottom describing hand-feel; never name a fiber composition unless confirmed by the user or a readable label.' },
      { index: 5, label: '细节 — 领口袖口裤脚', style: '细节拼图，种草式标注', design: '3格拼图：领口/袖口/裤脚，各带手写感标注', copywriting: '细节标注 3 条（只写可见工艺）', layout: '三格等分拼图', displayType: 'product', generationPrompt: 'Composite detail page in a three-panel grid: neckline, cuff and trouser-hem close-ups of the exact product, each with a short handwritten-style Chinese caption naming only the visible craft. Warm cream background, consistent soft light.' },
      { index: 6, label: '场景 — 居家多场景', style: '生活方式拼图，客厅/阳台/书桌', design: '3图拼组：沙发追剧/阳台晒太阳/书桌办公', copywriting: '场景小标 3 个，种草口吻短句', layout: '不规则拼图，留白错落', displayType: 'model', generationPrompt: 'Composite detail page, lifestyle collage of the model in the exact set: watching a show on the sofa, sunbathing on the balcony, working at a desk. Warm natural light, candid social-commerce feel, consistent cream and oatmeal palette.' },
      { index: 7, label: '多色 — 颜色与搭配', style: '多色平铺+上身小图组合', design: '上方多色平铺，下方1张上身图', copywriting: '色名标注（按真实款色）+ 搭配短句 1 句', layout: '上图下图组合排布', displayType: 'product', generationPrompt: 'Composite detail page. TOP: flat lay of the exact set in each real colorway on a cream background, color names labeled. BOTTOM: one lifestyle wearing photo. Do not invent colorways that do not exist.' },
      { index: 8, label: '贴士 — 尺码与选购清单', style: '清单式信息屏，种草口吻', design: '选购贴士清单4条+尺码表结构', copywriting: '贴士（版型偏向/选码建议口径）+ 尺码表按用户实测数据填入', layout: '上方清单，下方尺码表', displayType: 'graphic', generationPrompt: 'Composite detail page — shopping tips and size screen in a friendly note style. TOP: four short Chinese tips about fit and choosing a size, no invented data. BOTTOM: size table with columns size, suggested height, suggested weight, garment length, chest width — fill ONLY with user-supplied measurements, otherwise leave cells blank. Never invent numbers.' }
    ]
  },
  {
    id: 'minimal_white_value',
    name: '简装走量·极简白底',
    overallStyle: '极简白底·信息图风·参数优先·出图快（拼多多/1688简装走量）',
    suitableCategories: '简装基础套装·单T恤·单裤·走量批发款（拼多多/1688）',
    screenCount: 7,
    colorPalette: '主色 纯白 70% · 辅色 浅灰 25% · 点缀 品牌蓝 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·多色款图·面料特写·实测尺码与参数',
    screens: [
      { index: 1, label: '首屏 — 白底产品主图（承接主图）', style: '纯白底，产品居中，无干扰', design: '首图结构：产品+文案；产品大幅居中，顶部1句核心卖点', copywriting: '核心卖点 1 句 + 已确认数字卖点 1 个（阿拉伯数字，来自真实参数）', layout: '产品占幅≥50%，文字只在顶部一行', displayType: 'product', generationPrompt: 'E-commerce infographic opening screen on a pure white background. FIRST-IMAGE STRUCTURE: product + copy. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, dark charcoal on white for maximum contrast, product occupying at least 50% of the frame. MAIN: the exact product flat lay centered, one headline line at the top, nothing else.' },
      { index: 2, label: '参数 — 核心参数信息图', style: '参数表信息图，条目化清晰', design: '参数条目表：品名/版型/厚度/适用季节/包装形式（简装）', copywriting: '参数按商品真实信息填写；克重等数值只写已确认值，无则留空', layout: '全幅条目表，浅灰分隔线', displayType: 'graphic', generationPrompt: 'E-commerce infographic parameter screen. A clean itemized table: product name, fit, thickness level, season, simple packaging form. Fill values only from user-supplied product facts; any weight or numeric field stays blank unless confirmed. Never invent numbers. White background, light grey rules.' },
      { index: 3, label: '细节 — 面料与做工', style: '白底特写，工艺直观', design: '2图并排：面料纹理/走线包边', copywriting: '细节标注（只写可见项）', layout: '左右各50%，白底', displayType: 'product', generationPrompt: 'Composite detail page on white, split in two. LEFT: macro of the fabric texture from the reference product. RIGHT: stitching and binding close-up. Short Chinese captions with visible facts only; composition only when confirmed by the user or a readable label.' },
      { index: 4, label: '结构 — 版型标注图', style: '平铺标注，结构线清晰', design: '产品平铺居中，领口/肩线/袖口/下摆/裤腰引线标注', copywriting: '部位标注（按产品真实结构）', layout: '产品居中，标注四周分布', displayType: 'product', generationPrompt: 'Composite garment structure diagram on white. Center: front flat lay of the exact product. Thin-line callouts to neckline, shoulder, cuff, hem and waistband — only parts the real product has, with exact closure count and placement preserved.' },
      { index: 5, label: '多色多角度 — 款色展示', style: '白底陈列，角度统一', design: '正面/背面/多色小图网格', copywriting: '角度与色名标注（按真实款色）', layout: '2x2网格，白底', displayType: 'product', generationPrompt: 'Composite detail page on white in a 2x2 grid: front view, back view, and each real colorway of the exact product, identical angle and lighting, with short labels. Do not invent colorways that do not exist.' },
      { index: 6, label: '尺码 — 规格表', style: '标准规格表，数字清晰', design: '尺码表+测量部位示意小图', copywriting: '尺码表按用户提供的实测数据填入，不编造数值', layout: '上方示意小图，下方表格', displayType: 'graphic', generationPrompt: 'Composite apparel size guide on white. Small measurement diagram on top; below, a table with columns size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers.' },
      { index: 7, label: '清单 — 包装与售后', style: '清单信息屏，简洁收尾', design: '包装清单+发货/售后条目（按店铺已确认政策）', copywriting: '清单逐项按真实包装与已确认政策填写，不编造时效', layout: '两列清单条目，白底', displayType: 'graphic', generationPrompt: 'E-commerce infographic closing screen on white. Two lists: package contents exactly as packed, and shipping / after-sales points strictly following the shop confirmed policies. Never invent delivery times or guarantees.' }
    ]
  },
  {
    id: 'senior_warm_trust',
    name: '中老年保暖·安心之选',
    overallStyle: '暖米温情·大字清晰·信任与质检加重·长辈模特真实亲切（淘宝）',
    suitableCategories: '中老年保暖套装·德绒/羊毛蚕丝口径保暖款·送父母款（淘宝）',
    screenCount: 9,
    colorPalette: '主色 暖米 70% · 辅色 深枣红 25% · 点缀 藏青 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·面料特写·洗标吊牌·质检资料（如有）·实测尺码数据',
    screens: [
      { index: 1, label: '首屏 — 温暖主视觉（承接主图）', style: '暖光居家，长辈模特穿套装微笑，亲切可信', design: '首图结构：产品+文案+细节；大字标题1句保暖主张，角落面料细节窗', copywriting: '核心卖点 1 句（大字、只讲1个主表达）+ 已确认数字卖点 1 个（阿拉伯数字）', layout: '全幅模特图，标题在上部，字号偏大', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen. FIRST-IMAGE STRUCTURE: product + copy + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — extra-large bold sans-serif headline about 1/6 of the image height, deep maroon on warm cream for high contrast, product occupying at least 40% of the frame. MAIN: a kind senior model wearing the exact thermal set in a warm-lit home, gentle smile, small fabric macro inset at lower right.' },
      { index: 2, label: '痛点 — 长辈怕冷', style: '共鸣场景，冬日清晨', design: '场景图+痛点大字短句3条', copywriting: '痛点短句 3 条（手脚凉/夜里冷/普通内衣单薄，只写感受不写疗效）', layout: '上图下文，文字字号偏大', displayType: 'model', generationPrompt: 'Composite detail page — pain point screen. A senior model in the exact set by a window on a cold morning, rubbing hands for warmth. Below: three short large-type Chinese lines about cold hands and chilly nights. Feelings only — no medical, circulation or therapeutic claims.' },
      { index: 3, label: '机制 — 蓄热结构示意', style: '结构剖面信息图，大字标注', design: '面料层剖面+绒面示意，标注字号大', copywriting: '结构标注（德绒/羊毛蚕丝等材质名只按已确认信息写，未确认写以已确认材质为准）', layout: '中央剖面图，标注引线粗而清晰', displayType: 'graphic', generationPrompt: 'E-commerce infographic mechanism screen with large readable labels. Center: layered-structure diagram of the actual fabric showing the brushed fleece side against the skin. Name fibers such as thermal fleece or wool-silk ONLY when confirmed by the user or a readable label, otherwise label it 以已确认材质为准. Never invent thickness, weight or temperature-retention numbers.' },
      { index: 4, label: '面料 — 绒面特写', style: '微距特写，绒感可见', design: '全幅绒面微距+1句触感描述', copywriting: '触感短句 1 句（以真实手感为准）', layout: '全幅图，底部文字条', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro close-up of the brushed fleece surface from the reference product under warm raking light, showing pile texture clearly. Bottom strip: one short Chinese hand-feel line. No fiber names unless confirmed by the user or a readable label.' },
      { index: 5, label: '质检 — 检测与把关', style: '质检流程信息图，稳重可信', design: '质检流程3步图示+报告位（有真实报告才放）', copywriting: '质检条目按真实资料填写；无报告则只写把关流程，不编造认证与检测数值', layout: '三步横排，下方资料卡位', displayType: 'graphic', generationPrompt: 'E-commerce infographic quality-control screen. Three step icons: fabric inspection, stitching check, finished-garment review. A document card area reserved for a real test report ONLY if the user supplies one; otherwise describe the checking process in words. Never fabricate certifications, report numbers or test values.' },
      { index: 6, label: '工艺 — 适老细节', style: '细节特写，贴心设计点', design: '3格特写：领口松紧/袖口/裤腰，各带大字标注', copywriting: '细节标注（只写可见设计：好穿脱/不勒/走线）', layout: '三格等分，标注字号大', displayType: 'product', generationPrompt: 'Composite detail page in three panels with large captions: neckline ease, cuff finish, waistband comfort of the exact product. Captions name only visible design facts such as easy to put on and non-binding fit. Warm cream background.' },
      { index: 7, label: '场景 — 长辈日常', style: '生活化三场景，真实亲切', design: '3图纵排：晨练回家/午间小憩/傍晚散步', copywriting: '场景小标 3 个 + 每场1行短句', layout: '纵向3图连续排布', displayType: 'model', generationPrompt: 'Composite detail page with three everyday scenes of the senior model in the exact set: returning from morning exercise, resting at noon, taking an evening stroll in the neighborhood. Natural relaxed poses, warm consistent palette.' },
      { index: 8, label: '尺码 — 大字选码表', style: '大字版尺码表，行高宽松易读', design: '尺码表字号放大+选码提示大字1行', copywriting: '尺码表按用户提供的实测数据填入；提示：拿不准先咨询客服（按店铺口径）', layout: '全幅表格，行距宽松', displayType: 'graphic', generationPrompt: 'Composite apparel size guide in extra-large type for senior readers. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers. One large line below advising size consultation.' },
      { index: 9, label: '收尾 — 安心购买说明', style: '文字信息屏，稳重收尾', design: '退换/发货/咨询三段说明+品牌小标', copywriting: '三段按店铺已确认政策填写，不编造时效与承诺数字', layout: '三段纵排，大字标题', displayType: 'text', generationPrompt: 'Composite detail page — closing information screen in large type. THREE sections with bold headings: returns, shipping, size consultation — wording strictly follows the shop confirmed policies; never invent delivery times or guarantees. Small brand mark at the bottom.' }
    ]
  },
  {
    id: 'family_same_style',
    name: '全家同款·多体型版',
    overallStyle: '明亮家庭感·同款多体型同框·齐码展示·温馨统一（淘宝/天猫）',
    suitableCategories: '全家同款家居套装·亲子保暖套装·多码段基础款（淘宝/天猫）',
    screenCount: 8,
    colorPalette: '主色 奶白 70% · 辅色 浅天蓝 25% · 点缀 暖橘 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·多色款图·各码段信息·模特上身参考',
    screens: [
      { index: 1, label: '首屏 — 全家同框（承接主图）', style: '明亮客厅，多位家庭成员同款同框，老少齐全', design: '首图结构：产品+文案；全家同框大图，顶部1句同款主张', copywriting: '核心卖点 1 句（全家同款/齐码）+ 已确认数字卖点 1 个（阿拉伯数字，如可选颜色数）', layout: '全幅家庭合影式构图，标题在上部留白', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen. FIRST-IMAGE STRUCTURE: product + copy. CONSISTENCY: this first screen must continue the product main image — same product, same colorways, same single core claim, same models and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, high contrast, products occupying at least 40% of the frame. MAIN: a bright living-room group photo — grandparents, parents and a child all wearing the exact same homewear set in different colorways, natural relaxed poses.' },
      { index: 2, label: '体型 — 多体型同款对比', style: '同款不同体型并排，版型说服力', design: '2-3位不同体型模特并排同款，标注体型参考', copywriting: '体型参考标注（身高/体重区间只写用户提供的参考值）', layout: '横排并排图，底部标注条', displayType: 'model', generationPrompt: 'Composite detail page. The exact same set shown side by side on two or three models of clearly different body types and sizes, same angle and lighting. Bottom caption strip gives fit reference ONLY with height/weight ranges supplied by the user; otherwise write 版型宽松，多体型可穿 without numbers.' },
      { index: 3, label: '码段 — 全码段展示', style: '码段信息图，儿童到成人一字排开', design: '同款按码段顺序陈列：儿童码→成人码', copywriting: '码段名称按商品真实码段填写（如身高码/字母码），不编造数值', layout: '横向陈列图+下方码段条', displayType: 'product', generationPrompt: 'Composite detail page. The exact set laid out in a row ordered by the real size range of the product, from child sizes to adult sizes, each with its size label as supplied by the user. Never invent size values or ranges the product does not have.' },
      { index: 4, label: '面料 — 全家共用一张料', style: '面料特写+全家通用卖点', design: '左面料微距，右卖点3条', copywriting: '卖点 3 条（只写可见/已确认事实，全人群通用口径）', layout: '左图右文', displayType: 'product', generationPrompt: 'Composite detail page. LEFT: macro close-up of the fabric texture from the reference product. RIGHT: three factual points that apply to every wearer — hand-feel, binding finish, stretch allowance. Composition only when confirmed by the user or a readable label.' },
      { index: 5, label: '细节 — 各码段同工艺', style: '细节特写组图，工艺一致性', design: '3格特写：领口/袖口/裤腰（取不同码段实物）', copywriting: '细节标注（只写可见工艺）', layout: '三格等分', displayType: 'product', generationPrompt: 'Composite detail page in three panels: neckline, cuff and waistband close-ups taken from different sizes of the exact product, showing the same craft across the whole size range. Short Chinese captions, visible facts only.' },
      { index: 6, label: '场景 — 家庭日常', style: '温馨家庭场景，周末日常', design: '3图拼组：客厅游戏/厨房协作/阳台晾晒', copywriting: '场景小标 3 个 + 每场1行短句', layout: '不规则拼图，暖调统一', displayType: 'model', generationPrompt: 'Composite detail page, warm family collage: playing in the living room, helping in the kitchen, hanging laundry on the balcony — family members in the exact set, natural candid moments, consistent cream and sky-blue palette.' },
      { index: 7, label: '多色 — 一人一色', style: '多色陈列，每人一色呼应首屏', design: '多色款平铺+小幅上身图组合', copywriting: '色名标注（按真实款色）', layout: '上方平铺，下方上身小图', displayType: 'product', generationPrompt: 'Composite detail page. TOP: flat lay of the exact set in each real colorway with color names. BOTTOM: a small group wearing photo echoing the first screen, one color per person. Do not invent colorways that do not exist.' },
      { index: 8, label: '尺码 — 全家选码指南', style: '分段尺码表：儿童段/成人段分区', design: '两段表格分区呈现+选码提示', copywriting: '尺码表按用户提供的实测数据填入（儿童身高码与成人码分开列），不编造数值', layout: '上下两段表格', displayType: 'graphic', generationPrompt: 'Composite apparel size guide with two clearly separated tables: child sizes and adult sizes. Columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structures with blank cells. Never invent numbers.' }
    ]
  },
  {
    id: 'winter_heat_promo',
    name: '加绒大促·秋冬蓄热',
    overallStyle: '秋冬大促·暖橙红氛围·季节 campaign·促销节奏分明（淘宝/拼多多秋冬）',
    suitableCategories: '加绒保暖套装·德绒打底套装·秋冬大促款（淘宝/拼多多）',
    screenCount: 8,
    colorPalette: '主色 深咖/炭黑 70% · 辅色 暖橙 25% · 点缀 米白 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·绒面特写·活动信息（已确认）·实测尺码数据',
    screens: [
      { index: 1, label: '首屏 — 大促主视觉（承接主图）', style: '深底暖橙光，模特穿加绒套装，冬日氛围', design: '首图结构：产品+文案+细节；大标题保暖主张+活动角标位，角落绒面细节窗', copywriting: '核心卖点 1 句 + 活动信息按已确认口径（价格/活动名只写真实活动）', layout: '全幅模特图，标题上部，活动角标右上（留位）', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen, winter campaign mood. FIRST-IMAGE STRUCTURE: product + copy + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, warm orange on deep brown for high contrast, product occupying at least 40% of the frame. MAIN: a model wearing the exact fleece-lined thermal set against a deep warm backdrop with soft orange glow, fleece macro inset at lower right, an empty badge area at top right reserved for confirmed campaign text only.' },
      { index: 2, label: '痛点 — 寒冬场景', style: '寒风户外与室内温暖对比', design: '左右对比：户外寒风/回家温暖', copywriting: '痛点与转折短句各 1 句（只写感受）', layout: '左右分屏对比', displayType: 'model', generationPrompt: 'Composite detail page in a left-right contrast: LEFT the model outdoors in cold wind wearing layers, RIGHT the same model at home in just the exact thermal set, relaxed and warm. One short Chinese line under each side. Feelings only, no temperature numbers.' },
      { index: 3, label: '机制 — 绒层蓄热示意', style: '剖面信息图，绒层放大', design: '绒面剖面放大图+蓄热原理通俗标注', copywriting: '机制标注（绒面锁温通俗说法，不写未证实数据）', layout: '中央剖面图，标注四周', displayType: 'graphic', generationPrompt: 'E-commerce infographic mechanism screen. A magnified cross-section diagram of the actual brushed fleece fabric showing how the raised pile traps still air. Plain-language Chinese callouts only; never invent thickness, weight (gsm) or warmth-retention figures.' },
      { index: 4, label: '利益 — 大促卖点×3', style: '促销信息图，卖点卡醒目', design: '3张卖点卡：绒感/版型/活动（活动卡按已确认信息）', copywriting: '卖点 3 条（产品事实2条+活动1条，活动只写真实活动）', layout: '三卡横排，深底橙字', displayType: 'graphic', generationPrompt: 'E-commerce infographic benefits screen on a deep brown background. Three bold cards: fleece hand-feel, fit and stretch, and one campaign card whose wording strictly follows the user-confirmed promotion — if no promotion is confirmed, use a third product-fact card instead. No invented prices or discounts.' },
      { index: 5, label: '细节 — 绒面与工艺', style: '微距特写，绒感与走线', design: '2图并排：绒面微距/领口袖口工艺', copywriting: '细节标注（只写可见项）', layout: '左右各50%', displayType: 'product', generationPrompt: 'Composite detail page split in two. LEFT: macro of the fleece pile from the reference product under warm raking light. RIGHT: neckline and cuff finishing close-up. Short Chinese captions, visible facts only; fiber names only when confirmed by the user or a readable label.' },
      { index: 6, label: '场景 — 冬日日常', style: '冬日生活化，暖调统一', design: '3图纵排：通勤打底/居家/户外叠穿', copywriting: '场景小标 3 个 + 每场1行短句', layout: '纵向3图连续排布', displayType: 'model', generationPrompt: 'Composite detail page with three winter scenes of the model in the exact set: as a base layer under a commute coat, relaxing at home, layered for a cold walk. Consistent deep brown and warm orange palette.' },
      { index: 7, label: '信任 — 品质与售后', style: '承诺信息卡，大促期信任', design: '3张承诺卡（按店铺已确认政策）', copywriting: '承诺按已确认政策填写，不编造时效与赠品', layout: '三卡横排', displayType: 'graphic', generationPrompt: 'E-commerce infographic trust screen. Three cards: quality check, returns, shipping — wording strictly follows the shop confirmed policies and the confirmed campaign rules. Never invent delivery times, gifts or guarantees.' },
      { index: 8, label: '尺码 — 选码+活动收尾', style: '表格+收尾主张', design: '上方尺码表，下方活动收尾句（按已确认活动）', copywriting: '尺码表按用户实测数据填入；收尾句 1 句', layout: '表格占60%，收尾区占40%', displayType: 'graphic', generationPrompt: 'Composite apparel size guide and campaign closing screen. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with user-supplied measurements, otherwise render blank cells; never invent numbers. Below: one short closing line following the confirmed campaign wording only.' }
    ]
  },
  {
    id: 'nordic_oak_home',
    name: '简约北欧·原木家居',
    overallStyle: '北欧极简·原木燕麦·冷色柔光·大面积留白（淘宝/小红书家居向）',
    suitableCategories: '基础家居套装·纯色打底套装·极简风睡衣（淘宝/小红书）',
    screenCount: 8,
    colorPalette: '主色 燕麦白/浅原木 70% · 辅色 雾灰蓝 25% · 点缀 深胡桃 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·面料特写·模特上身图·多色款图',
    screens: [
      { index: 1, label: '首屏 — 原木极简主视觉（承接主图）', style: '原木家居，自然冷柔光，极简留白', design: '首图结构：产品+文案（极简）；模特居中，左上小字标题1句', copywriting: '核心卖点 1 句（极短）+ 已确认数字卖点 1 个（阿拉伯数字，来自真实参数）', layout: '全幅模特图，文字只占左上小块，留白≥45%', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen, Nordic minimal style. FIRST-IMAGE STRUCTURE: product + copy (minimal). CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, deep walnut on oat white for high contrast, product occupying at least 40% of the frame. MAIN: a model wearing the exact solid-color homewear set in a pale-oak room, cool soft daylight, generous negative space, small headline at upper left.' },
      { index: 2, label: '产品 — 平铺陈列', style: '原木台面平铺，秩序感', design: '套装折叠平铺+小件配饰留白点缀', copywriting: '产品名 1 行 + 版型短句 1 句', layout: '平铺居中，四周大留白', displayType: 'product', generationPrompt: 'Composite detail page. Neatly folded flat lay of the exact set on a pale oak surface, one small neutral prop at the edge, wide negative space around. One short Chinese line naming the product and its fit. Cool soft light, no clutter.' },
      { index: 3, label: '面料 — 纹理特写', style: '微距纹理，冷柔光', design: '全幅面料纹理+底部极简说明', copywriting: '纹理描述 1 句；成分只按已确认信息写', layout: '全幅图，底部小字条', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro of the fabric weave from the reference product in cool diffused light. Bottom: one minimal Chinese line describing the visible texture. Never name a fiber composition unless confirmed by the user or a readable label.' },
      { index: 4, label: '细节 — 极简工艺', style: '细节特写，线条干净', design: '2图并排：领口/袖口或裤腰，极简标注', copywriting: '细节标注（只写可见工艺）', layout: '左右各50%，细线分隔', displayType: 'product', generationPrompt: 'Composite detail page split in two with a hairline divider. LEFT: neckline close-up of the exact product. RIGHT: cuff or waistband close-up. Short minimal Chinese captions, visible facts only, oat-white background.' },
      { index: 5, label: '上身 — 居家日常', style: '生活化全身图，原木空间', design: '模特全身图+场景短句', copywriting: '场景短句 1 句（居家日常感受）', layout: '全幅图，文字在下方留白', displayType: 'model', generationPrompt: 'Composite detail page. Full-body photo of the model wearing the exact set in a bright Scandinavian living room with oak furniture and a linen sofa, relaxed standing pose. One short Chinese line below. Cool soft daylight throughout.' },
      { index: 6, label: '多色 — 纯色系展示', style: '纯色多款并列，色卡感', design: '多色款横排+色名小标', copywriting: '色名标注（按真实款色）', layout: '横排陈列，间距均匀', displayType: 'product', generationPrompt: 'Composite detail page. A row of the exact set in each real solid colorway on an oat-white background, identical folding and angle, small color-name labels beneath. Do not invent colorways that do not exist.' },
      { index: 7, label: '尺码 — 简洁规格表', style: '极简表格，灰线细字', design: '尺码表+测量示意小图', copywriting: '尺码表按用户提供的实测数据填入，不编造数值', layout: '上方小图，下方表格', displayType: 'graphic', generationPrompt: 'Composite apparel size guide, minimal Nordic table design. Columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers.' },
      { index: 8, label: '收尾 — 品牌极简收尾', style: '留白收尾，品牌小标', design: '品牌名小字居中+1句主张+氛围小图', copywriting: '品牌主张 1 句（极短）', layout: '大留白，文字居中偏上', displayType: 'graphic', generationPrompt: 'Composite detail page — minimal brand closing screen. Mostly oat-white negative space, small centered brand name, one very short brand line, and a small calm home-scene photo at the bottom. Nothing else.' }
    ]
  },
  {
    id: 'zen_wellness_warm',
    name: '国风禅意·养生暖护',
    overallStyle: '国风禅意·黛青茶色·东方留白·诗意排版（中老年向，重美学）',
    suitableCategories: '中老年保暖套装·羊毛蚕丝口径暖护款·国风家居服（淘宝）',
    screenCount: 8,
    colorPalette: '主色 月白/茶白 70% · 辅色 黛青 25% · 点缀 朱砂 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·面料特写·洗标吊牌·模特上身图',
    screens: [
      { index: 1, label: '首屏 — 禅意主视觉（承接主图）', style: '东方留白，长辈模特着套装静立，茶室氛围', design: '首图结构：产品+文案；竖排感标题1句暖护主张，朱砂小印点缀', copywriting: '核心卖点 1 句（只讲1个主表达）+ 已确认数字卖点 1 个（阿拉伯数字）', layout: '全幅模特图，标题在右侧留白区', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen, Chinese zen aesthetic. FIRST-IMAGE STRUCTURE: product + copy. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold sans-serif headline about 1/6 to 1/8 of the image height, deep indigo on moon-white for high contrast, product occupying at least 40% of the frame. MAIN: a senior model wearing the exact thermal set standing calmly in a quiet tea-room corner, soft side light, generous eastern negative space, headline on the right whitespace with one small vermilion seal accent.' },
      { index: 2, label: '意境 — 四时暖护', style: '季节意境图，冬日窗景', design: '窗景氛围图+短句1组', copywriting: '意境短句 1 组（冬日暖护，只写意境不写疗效）', layout: '全幅氛围图，文字在下方', displayType: 'model', generationPrompt: 'Composite detail page. A serene winter window scene: the senior model in the exact set reading by the window, snow softly visible outside, warm light inside. One short poetic Chinese line below about winter warmth. Mood only — no health or therapeutic claims.' },
      { index: 3, label: '面料 — 经纬特写', style: '微距织纹，东方质感', design: '全幅织纹特写+材质说明位', copywriting: '材质说明只按已确认信息写（羊毛/蚕丝等未确认不写），未确认写以已确认材质为准', layout: '全幅图，底部说明条', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro of the woven texture from the reference product in soft warm light. Bottom strip: material description ONLY when confirmed by the user or a readable label — name wool or silk solely on that basis, otherwise write 以已确认材质为准. Never invent blend ratios.' },
      { index: 4, label: '工艺 — 东方细节', style: '细节特写，盘扣感线条（以真实工艺为准）', design: '3格特写：领口/门襟/袖口', copywriting: '细节标注（只写产品真实存在的工艺）', layout: '三格等分，茶白底', displayType: 'product', generationPrompt: 'Composite detail page in three panels: neckline, front placket and cuff close-ups of the exact product, showing only the fastenings and finishes the real garment has. Short Chinese captions, moon-white background, quiet elegant spacing.' },
      { index: 5, label: '上身 — 长辈日常', style: '生活化场景，太极晨练/品茶', design: '2图组合：晨练舒展/室内品茶', copywriting: '场景短句 2 条（日常感受）', layout: '上下2图，各带短句', displayType: 'model', generationPrompt: 'Composite detail page with two calm scenes of the senior model in the exact set: gentle morning stretching in a courtyard, and drinking tea indoors. Natural unhurried poses, consistent indigo and tea-white palette.' },
      { index: 6, label: '卖点 — 暖护三则', style: '竖排文字信息图，东方排版', design: '三则卖点竖排并列，细线分隔', copywriting: '卖点 3 条（只写可见/已确认事实，通俗克制）', layout: '三列竖排感排版，月白底', displayType: 'graphic', generationPrompt: 'E-commerce infographic benefits screen with an eastern editorial layout. Three factual points in vertical-feeling columns divided by hairlines: fabric hand-feel, easy fit for seniors, careful stitching — visible or user-confirmed facts only, no health claims. Moon-white background, indigo type, one vermilion accent.' },
      { index: 7, label: '尺码 — 清晰选码表', style: '清晰表格，字号适中偏大', design: '尺码表+选码提示', copywriting: '尺码表按用户提供的实测数据填入，不编造数值', layout: '全幅表格，下方提示行', displayType: 'graphic', generationPrompt: 'Composite apparel size guide with clear, slightly large type. Columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers.' },
      { index: 8, label: '收尾 — 安心说明', style: '文字收尾，稳重东方感', design: '洗护/售后/咨询三段+品牌印记', copywriting: '三段按洗标与店铺已确认政策填写，不编造承诺', layout: '三段纵排，印记在右下', displayType: 'text', generationPrompt: 'Composite detail page — closing information screen. THREE sections with bold headings: care (strictly following the wash label), after-sales and size consultation (strictly following the shop confirmed policies). A small brand seal mark at lower right. Never invent guarantees or times.' }
    ]
  },
  {
    id: 'youth_sport_casual',
    name: '青春活力·运动休闲',
    overallStyle: '青春运动·明快撞色·街头活力·动感构图（青年款）',
    suitableCategories: '单T恤·加绒背心·运动休闲套装·青年基础款（淘宝/拼多多）',
    screenCount: 8,
    colorPalette: '主色 纯白/浅灰 70% · 辅色 宝蓝 25% · 点缀 荧光黄绿 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·模特动态图·面料特写·多色款图',
    screens: [
      { index: 1, label: '首屏 — 动感主视觉（承接主图）', style: '明快动感，青年模特动态姿势，街头/运动场氛围', design: '首图结构：产品+细节；模特动态大图+局部面料细节窗，标题斜排1句', copywriting: '核心卖点 1 句（只讲1个主表达）+ 已确认数字卖点 1 个（阿拉伯数字）', layout: '全幅动态图，标题在左上斜排，细节窗右下', displayType: 'model', generationPrompt: 'E-commerce infographic opening screen, youthful sporty energy. FIRST-IMAGE STRUCTURE: product + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim, same model and styling; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — bold italic-leaning sans-serif headline about 1/6 to 1/8 of the image height, royal blue on white for high contrast, product occupying at least 40% of the frame. MAIN: a young model in the exact tee or vest mid-motion on a bright street court, dynamic diagonal composition, fabric macro inset at lower right.' },
      { index: 2, label: '版型 — 上身效果', style: '多角度上身，动静结合', design: '2图组合：静态全身/动态瞬间', copywriting: '版型短句 1-2 条（只写可见版型感受）', layout: '左右分图', displayType: 'model', generationPrompt: 'Composite detail page split in two. LEFT: full-body standing shot of the young model in the exact product. RIGHT: a dynamic action moment (stretching, jogging in place). Same model and product, bright consistent light.' },
      { index: 3, label: '面料 — 运动织法特写', style: '微距特写，织法与弹力示意', design: '面料微距+拉伸示意小图', copywriting: '面料描述（速干等功能只写已确认口径，不编数据）', layout: '主图特写+右下示意窗', displayType: 'product', generationPrompt: 'Composite detail page. Macro close-up of the knit structure from the reference product, with a small inset showing gentle fabric stretch. Describe visible structure only; any quick-dry or cooling wording must follow the user-confirmed description exactly — never invent performance data.' },
      { index: 4, label: '细节 — 领口袖口下摆', style: '细节三格，运动工艺', design: '3格特写：领口罗纹/袖口/下摆或背心肩带', copywriting: '细节标注（只写可见工艺）', layout: '三格等分', displayType: 'product', generationPrompt: 'Composite detail page in three panels: ribbed neckline, cuff and hem (or vest shoulder strap) close-ups of the exact product. Short energetic Chinese captions, visible facts only, white background.' },
      { index: 5, label: '场景 — 青年日常', style: '生活化三场景，校园/街头/球场', design: '3图拼组，动感错落', copywriting: '场景小标 3 个 + 每场1行短句', layout: '不规则拼图', displayType: 'model', generationPrompt: 'Composite detail page, energetic collage of the young model in the exact product: campus walk, street hangout, casual court play. Bright daylight, consistent white, blue and neon-accent palette.' },
      { index: 6, label: '多色 — 活力配色展示', style: '多色并列，撞色陈列', design: '多色款横排+色名标注', copywriting: '色名标注（按真实款色）', layout: '横排陈列，浅灰底', displayType: 'product', generationPrompt: 'Composite detail page. A row of the exact product in each real colorway on a light grey background, identical angle and lighting, color names labeled beneath. Do not invent colorways that do not exist.' },
      { index: 7, label: '搭配 — 一衣多穿', style: '搭配展示，单品多搭', design: '3种搭配小图：外穿/内搭/运动搭', copywriting: '搭配短句 3 条', layout: '三图横排', displayType: 'model', generationPrompt: 'Composite detail page with three styling shots of the exact hero item: worn solo, layered under an open shirt or jacket, and styled for sport. Same model, one short Chinese caption per look.' },
      { index: 8, label: '尺码 — 选码表', style: '清晰表格，运动风小标题', design: '尺码表+体型选码提示', copywriting: '尺码表按用户提供的实测数据填入；体型提示只写版型口径，不编造数值', layout: '上方表格，下方提示行', displayType: 'graphic', generationPrompt: 'Composite apparel size guide. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers. One fit-guidance line below based on the real cut of the garment.' }
    ]
  },
  {
    id: 'department_promo',
    name: '百货促销·活动大促',
    overallStyle: '百货活动·红白价格感·促销氛围浓·信息密度高（活动页专用）',
    suitableCategories: '活动促销款·简装走量套装·换季清仓款（1688/拼多多/淘宝活动）',
    screenCount: 8,
    colorPalette: '主色 纯白 70% · 辅色 中国红 25% · 点缀 金黄 5%（70:25:5，色相≤3）',
    suggestedRefInfo: '上传产品正反面·多色款图·活动信息（已确认）·实测尺码数据',
    screens: [
      { index: 1, label: '首屏 — 活动主视觉（承接主图）', style: '红白促销氛围，产品大幅居中，活动横幅位', design: '首图结构：产品+文案+细节；顶部活动横幅（按已确认活动），产品+卖点标题，角落细节窗', copywriting: '核心卖点 1 句 + 活动文案按已确认口径（价格只写真实活动价）', layout: '横幅在顶部，产品居中占幅≥40%，标题在产品上方', displayType: 'product', generationPrompt: 'E-commerce infographic opening screen, department-store promotion energy. FIRST-IMAGE STRUCTURE: product + copy + detail inset. CONSISTENCY: this first screen must continue the product main image — same product, same colorway, same single core claim; introduce no new claims. MOBILE READABILITY: one single main message only; the headline must stay fully readable when the image is scaled down to 200px wide — extra-bold sans-serif headline about 1/6 to 1/8 of the image height, white on red banner and red on white for high contrast, product occupying at least 40% of the frame. MAIN: the exact product large and centered on white, a red campaign banner across the top carrying ONLY the user-confirmed campaign wording, fabric detail inset at a lower corner. Never invent prices or discounts.' },
      { index: 2, label: '卖点 — 活动卖点×3', style: '促销卖点卡，红白醒目', design: '3张卖点卡：产品卖点2+活动卖点1（按已确认活动）', copywriting: '卖点 3 条（数字只用已确认的阿拉伯数字）', layout: '三卡横排，白底红框', displayType: 'graphic', generationPrompt: 'E-commerce infographic benefits screen on white with red frames. Three bold cards: two product-fact cards and one campaign card worded strictly from the user-confirmed promotion; if none is confirmed, make the third card another product fact. Numbers only when confirmed, in Arabic numerals. No invented prices.' },
      { index: 3, label: '细节 — 面料做工', style: '白底特写，促销不减质感', design: '2图并排：面料纹理/走线工艺', copywriting: '细节标注（只写可见项）', layout: '左右各50%', displayType: 'product', generationPrompt: 'Composite detail page on white split in two. LEFT: macro of the fabric texture from the reference product. RIGHT: stitching and binding close-up. Short Chinese captions, visible facts only; composition only when confirmed by the user or a readable label.' },
      { index: 4, label: '上身 — 模特展示', style: '明亮上身图，活动氛围点缀', design: '模特全身图+侧边卖点小条', copywriting: '版型短句 1-2 条', layout: '图占70%，侧栏30%', displayType: 'model', generationPrompt: 'Composite detail page. A bright full-body photo of a model wearing the exact product, with a slim side strip carrying two short factual fit lines. Light festive accents in red and gold, product unchanged and clearly visible.' },
      { index: 5, label: '多色多款 — 任选展示', style: '多款陈列，选择感强', design: '多色/多款网格陈列+色名标注', copywriting: '色名与款名标注（按真实款色）', layout: '网格陈列，白底', displayType: 'product', generationPrompt: 'Composite detail page. A tidy grid of the exact product in each real colorway and variant on white, identical angle and lighting, names labeled beneath each. Do not invent colorways or variants that do not exist.' },
      { index: 6, label: '参数 — 规格速览', style: '参数信息图，条目醒目', design: '参数条目表：品名/版型/厚度/季节/包装', copywriting: '参数按真实信息填写，数值只写已确认值', layout: '全幅条目表，红线分隔', displayType: 'graphic', generationPrompt: 'E-commerce infographic parameter screen on white with red rules. Itemized rows: product name, fit, thickness level, season, packaging form. Values only from user-supplied facts; weight or numeric fields stay blank unless confirmed. Never invent numbers.' },
      { index: 7, label: '尺码 — 选码表', style: '标准尺码表，活动期快速选码', design: '尺码表+选码提示1行', copywriting: '尺码表按用户提供的实测数据填入，不编造数值', layout: '上方表格，下方提示', displayType: 'graphic', generationPrompt: 'Composite apparel size guide on white. Table columns: size, suggested height, suggested weight, garment length, chest width — fill ONLY with measurements supplied by the user; if none are supplied, render the structure with blank cells. Never invent numbers. One short size-choice tip below.' },
      { index: 8, label: '收尾 — 活动说明与售后', style: '活动规则信息屏，条目清楚', design: '活动说明（按已确认规则）+发货售后两段', copywriting: '活动与售后按店铺已确认政策填写，不编造时效/赠品/规则', layout: '三段条目纵排', displayType: 'text', generationPrompt: 'Composite detail page — closing information screen. THREE sections with bold red headings: campaign rules, shipping, after-sales — every line strictly follows the user-confirmed campaign and the shop confirmed policies. Never invent deadlines, gifts, prices or guarantees.' }
    ]
  }
];

export function getDetailPreset(presetId: string): DetailPreset {
  return detailPresets.find((item) => item.id === presetId) || detailPresets[0];
}

export function resolveDetailPreset(presetId: string, preset?: DetailPreset): DetailPreset {
  return preset || getDetailPreset(presetId);
}

export const indoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const indoorSceneOptions = [
  { id: 'studio', label: '商业影棚' },
  { id: 'apartment', label: '居家空间' },
  { id: 'showroom', label: '服装品牌展厅' },
  { id: 'cafe', label: '亲子生活空间' },
  { id: 'kids', label: '童趣室内场景' }
] as const;

export const outdoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const outdoorSceneOptions = [
  { id: 'street', label: '亲子社区街景' },
  { id: 'garden', label: '花园/公园自然光' },
  { id: 'campus', label: '亲子庭院' },
  { id: 'resort', label: '亲子度假场景' },
  { id: 'trail', label: '安全草地轻户外' }
] as const;

export const realismOptions = [
  { id: 'commercial', label: '商业真实感' },
  { id: 'natural', label: '自然抓拍感' },
  { id: 'editorial', label: '杂志大片感' },
  { id: 'ecommerce', label: '电商可用感' }
] as const;

export const retouchModes = [
  { id: 'polish', label: 'AI 精修' },
  { id: 'replace', label: '模特换图' },
  { id: 'grid9', label: '九宫格精修' },
  { id: 'local', label: '局部重绘' }
] as const;
