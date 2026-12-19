// 国内DNS服务器
const domesticNameservers = [
  "https://223.5.5.5/dns-query#DIRECT",
  "https://doh.pub/dns-query#DIRECT",
];

// 国外DNS服务器
const foreignNameservers = [
  "https://dns.google/dns-query#Using",
  "https://1.0.0.1/dns-query#Using",
];

const dnsConfig = {
  "enable": true,
  "listen": "0.0.0.0:1053",
  "ipv6": false,
  "use-system-hosts": false,
  "cache-algorithm": "arc",
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/15",
  "fake-ip-filter": [
    "+.lan",
    "+.local",
    "+.msftconnecttest.com",
    "+.msftncsi.com",
    "localhost.ptlogin2.qq.com",
    "localhost.sec.qq.com",
    "localhost.work.weixin.qq.com"
  ],
  "default-nameserver": ["223.5.5.5", "119.29.29.29", "1.1.1.1", "8.8.8.8"],
  "nameserver": [...domesticNameservers, ...foreignNameservers],
  "nameserver-policy": {
    "geosite:private,cn,geolocation-cn": domesticNameservers,
    "geosite:google,youtube,telegram,gfw,geolocation-!cn": foreignNameservers
  }
};

// 规则集通用配置
const ruleProviderCommon = {
  "type": "http",
  "format": "yaml",
  "interval": 86400
};

// 规则集配置
const ruleProviders = {
  "Direct": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/Direct_classical_055a900ccd414d6a.yaml",
    "path": "./ruleset/loyalsoldier/Direct.yaml"
  },
  "AppleDirect": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/AppleDirect_classical_7b599bf8fa6e635a.yaml",
    "path": "./ruleset/loyalsoldier/AppleDirect.yaml"
  },
  "anti-ad": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://anti-ad.net/clash.yaml",
    "path": "./ruleset/loyalsoldier/antiad.yaml"
  },
  "AppleProxy": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/AppleProxy_classical_5426fdc73399c31b.yaml",
    "path": "./ruleset/loyalsoldier/AppleProxy.yaml"
  },
  "Anthropic": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/Anthropic_classical_e8dc18b70475045a.yaml",
    "path": "./ruleset/loyalsoldier/Anthropic.yaml"
  },
  "OpenAI": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/OpenAI_classical_cda01886e7b2ee62.yaml",
    "path": "./ruleset/loyalsoldier/OpenAI.yaml"
  },
  "Spotify": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/Spotify_classical_822ce41d873a2ee4.yaml",
    "path": "./ruleset/loyalsoldier/Spotify.yaml"
  },
  "Global": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://magicrule.pages.dev/data/_shared/artifacts/Global_domain_b09a4fb5fb19809c.yaml",
    "path": "./ruleset/loyalsoldier/Global.yaml"
  },
  "ChinaMax": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://rule2-ze9.pages.dev/data/_shared/artifacts/ChinaMax_domain_6553b8b50eca1ca1.yaml",
    "path": "./ruleset/loyalsoldier/ChinaMax.yaml"
  }
};

// 规则
const rules = [
  "RULE-SET, Direct, DIRECT",
  "RULE-SET, AppleDirect, DIRECT",
  "RULE-SET, anti-ad, REJECT",
  "RULE-SET, AppleProxy, Using",
  "RULE-SET, OpenAI, OpenAI",
  "RULE-SET, Anthropic, Anthropic",
  "RULE-SET, Spotify, Spotify",
  "RULE-SET, Global, Using",
  "RULE-SET, ChinaMax, DIRECT",
  "GEOIP, LAN, DIRECT, no-resolve",
  "GEOIP, CN, DIRECT, no-resolve",
  "MATCH, Using"
];

// 代理组通用配置
const groupBaseOption = {
  "interval": 300,
  "timeout": 3000,
  "url": "https://www.google.com/generate_204",
  "lazy": true,
  "max-failed-times": 3
};

// 嗅探配置 (适配移动端内核格式)
const snifferConfig = {
  "enable": true,
  "sniff": {
    "TLS": {
      "ports": [443]
    },
    "HTTP": {
      "ports": [80]
    }
  },
  "skip-domain": [
    "Mijia Cloud",
    "dlg.io.mi.com"
  ]
};

// 程序入口
function main(config) {
  const proxyCount = config?.proxies?.length ?? 0;
  const proxyProviderCount =
    typeof config?.["proxy-providers"] === "object" ? Object.keys(config["proxy-providers"]).length : 0;
  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error("配置文件中未找到任何代理");
  }

  // 覆盖原配置中DNS与内核参数
  config["dns"] = dnsConfig;
  config["unified-delay"] = true;
  config["sniffer"] = snifferConfig;

  // 覆盖原配置中的代理组
  config["proxy-groups"] = [
    {
      ...groupBaseOption,
      "name": "Using",
      "type": "select",
      "proxies": ["SG", "HK", "US", "JP"],
      "include-all": true,
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/fish.svg"
    },
    {
      ...groupBaseOption,
      "name": "OpenAI",
      "type": "select",
      "proxies": ["US", "SG"],
      "icon": "https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/ChatGPT.png"
    },
    {
      ...groupBaseOption,
      "name": "Anthropic",
      "type": "select",
      "proxies": ["US", "SG"],
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/claude.svg"
    },
    {
      ...groupBaseOption,
      "name": "Spotify",
      "type": "select",
      "proxies": ["Using", "JP", "HK", "US", "SG"],
      "icon": "https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Spotify.png"
    },
    {
      ...groupBaseOption,
      "name": "SG",
      "type": "select",
      "proxies": ["SG Delay"],
      "include-all": true,
      "filter": "(?=.*(🇸🇬|新加坡|\bSG|\bSGP|\bSingapore|狮城))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/sg.svg"
    },
    {
      ...groupBaseOption,
      "name": "HK",
      "type": "select",
      "proxies": ["HK Delay"],
      "include-all": true,
      "filter": "(?=.*(🇭🇰|香港|\bHK|\bHKG|\bHong))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/hk.svg"
    },
    {
      ...groupBaseOption,
      "name": "US",
      "type": "select",
      "proxies": ["US Delay"],
      "include-all": true,
      "filter": "(?=.*(🇺🇸|美国|\bUS|\bUnited|\bUSA))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/us.svg"
    },
    {
      ...groupBaseOption,
      "name": "JP",
      "type": "select",
      "proxies": ["JP Delay"],
      "include-all": true,
      "filter": "(?=.*(🇯🇵|日本|\bJP|\bJapan|\bJapanese))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/jp.svg"
    },
    {
      ...groupBaseOption,
      "name": "SG Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇸🇬|新加坡|\bSG|\bSGP|\bSingapore|狮城))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/sg.svg"
    },
    {
      ...groupBaseOption,
      "name": "HK Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇭🇰|香港|\bHK|\bHKG|\bHong))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/hk.svg"
    },
    {
      ...groupBaseOption,
      "name": "US Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇺🇸|美国|\bUS|\bUnited|\bUSA))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/us.svg"
    },
    {
      ...groupBaseOption,
      "name": "JP Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇯🇵|日本|\bJP|\bJapan|\bJapanese))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/jp.svg"
    }
  ];

  // 覆盖原配置中的规则与规则集
  config["rule-providers"] = ruleProviders;
  config["rules"] = rules;

  return config;
}