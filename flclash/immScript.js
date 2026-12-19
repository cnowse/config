const hostsConfig = {
  "22fdda19-c97b-41aa-ad85-3005c22b18a6.u9q2938ha9.sbs": "7a397f6a-1fa8-4fc7-968d-25f6d2201462.u9q2938ha9.sbs",
  "7726e17d-7444-40f7-8173-1ab14052b6a9.sl37n7f5fu.sbs": "6b6d8ca8-6639-4fca-a982-b1820245b586.sl37n7f5fu.sbs"
};

const dnsConfig = {
  "ipv6": false,
  "enable": true,
  "listen": "127.0.0.1:7874",
  "use-hosts": true,
  "proxy-server-nameserver": [
    "udp://127.0.0.1:7874"
  ],
  "enhanced-mode": "fake-ip",
  "default-nameserver": [
    "119.28.28.28",
    "119.29.29.29",
    "223.5.5.5",
    "223.6.6.6"
  ],
  "direct-nameserver": [
    "119.28.28.28",
    "119.29.29.29",
    "223.5.5.5",
    "223.6.6.6"
  ],
  "nameserver": [
    "https://iqsjp.com:44443/dns-query/e9bfeb2b-25b0-4f3e-a7b9-35491622163f",
    "https://fructose9971.sbs:44443/dns-query/e9bfeb2b-25b0-4f3e-a7b9-35491622163f",
    "https://plunging2474.sbs:44443/dns-query/e9bfeb2b-25b0-4f3e-a7b9-35491622163f",
    "https://submerge9832.sbs:443/dns-query/e9bfeb2b-25b0-4f3e-a7b9-35491622163f"
  ],
  "fake-ip-range": "198.18.0.1/15",
  "fake-ip-filter": [
    "22fdda19-c97b-41aa-ad85-3005c22b18a6.u9q2938ha9.sbs",
    "7726e17d-7444-40f7-8173-1ab14052b6a9.sl37n7f5fu.sbs",
    "7a397f6a-1fa8-4fc7-968d-25f6d2201462.u9q2938ha9.sbs",
    "6b6d8ca8-6639-4fca-a982-b1820245b586.sl37n7f5fu.sbs",
    "*.lan",
    "*.localdomain",
    "*.example",
    "*.invalid",
    "*.localhost",
    "*.test",
    "*.local",
    "*.home.arpa",
    "time.*.com",
    "time.*.gov",
    "time.*.edu.cn",
    "time.*.apple.com",
    "time1.*.com",
    "time2.*.com",
    "time3.*.com",
    "time4.*.com",
    "time5.*.com",
    "time6.*.com",
    "time7.*.com",
    "ntp.*.com",
    "ntp1.*.com",
    "ntp2.*.com",
    "ntp3.*.com",
    "ntp4.*.com",
    "ntp5.*.com",
    "ntp6.*.com",
    "ntp7.*.com",
    "*.time.edu.cn",
    "*.ntp.org.cn",
    "+.pool.ntp.org",
    "time1.cloud.tencent.com",
    "stun.*.*",
    "stun.*.*.*",
    "swscan.apple.com",
    "mesu.apple.com",
    "music.163.com",
    "*.music.163.com",
    "*.126.net",
    "musicapi.taihe.com",
    "music.taihe.com",
    "songsearch.kugou.com",
    "trackercdn.kugou.com",
    "*.kuwo.cn",
    "api-jooxtt.sanook.com",
    "api.joox.com",
    "y.qq.com",
    "*.y.qq.com",
    "streamoc.music.tc.qq.com",
    "mobileoc.music.tc.qq.com",
    "isure.stream.qqmusic.qq.com",
    "dl.stream.qqmusic.qq.com",
    "aqqmusic.tc.qq.com",
    "amobile.music.tc.qq.com",
    "localhost.ptlogin2.qq.com",
    "*.msftconnecttest.com",
    "*.msftncsi.com",
    "*.xiami.com",
    "*.music.migu.cn",
    "music.migu.cn",
    "+.wotgame.cn",
    "+.wggames.cn",
    "+.wowsgame.cn",
    "+.wargaming.net",
    "*.*.*.srv.nintendo.net",
    "*.*.stun.playstation.net",
    "xbox.*.*.microsoft.com",
    "*.*.xboxlive.com",
    "*.ipv6.microsoft.com",
    "teredo.*.*.*",
    "teredo.*.*",
    "speedtest.cros.wr.pvp.net",
    "+.jjvip8.com",
    "www.douyu.com",
    "activityapi.huya.com",
    "activityapi.huya.com.w.cdngslb.com",
    "www.bilibili.com",
    "api.bilibili.com",
    "a.w.bilicdn1.com",
    "iqsjp.com",
    "fructose9971.sbs",
    "plunging2474.sbs",
    "submerge9832.sbs"
  ]
};

// 规则集通用配置
const ruleProviderCommon = {
  "type": "http",
  "format": "yaml",
  "interval": 86400
};

// 规则集配置
const ruleProviders = {
  "anti-ad": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://anti-ad.net/clash.yaml",
    "path": "./ruleset/loyalsoldier/antiad.yaml"
  },
  "Microsoft": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Microsoft/Microsoft_No_Resolve.yaml",
    "path": "./ruleset/loyalsoldier/Microsoft.yaml"
  },
  "Copilot": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Copilot/Copilot_No_Resolve.yaml",
    "path": "./ruleset/loyalsoldier/Copilot.yaml"
  },
  "Claude": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Claude/Claude.yaml",
    "path": "./ruleset/loyalsoldier/Claude.yaml"
  },
  "OpenAI": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/OpenAI/OpenAI.yaml",
    "path": "./ruleset/loyalsoldier/OpenAI.yaml"
  },
  "Jetbrains": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Jetbrains/Jetbrains_No_Resolve.yaml",
    "path": "./ruleset/loyalsoldier/Jetbrains.yaml"
  },
  "Spotify": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Spotify/Spotify_No_Resolve.yaml",
    "path": "./ruleset/loyalsoldier/Spotify.yaml"
  },
  "YouTube": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/YouTube/YouTube.yaml",
    "path": "./ruleset/loyalsoldier/YouTube.yaml"
  },
  "YouTubeMusic": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/YouTubeMusic/YouTubeMusic.yaml",
    "path": "./ruleset/loyalsoldier/YouTubeMusic.yaml"
  }
};

// 规则
const rules = [
  "RULE-SET, anti-ad, REJECT",
  "RULE-SET, Copilot, Copilot",
  "RULE-SET, YouTube, Using",
  "RULE-SET, YouTubeMusic, Using",
  "RULE-SET, Microsoft, DIRECT",
  "RULE-SET, OpenAI, OpenAI",
  "RULE-SET, Claude, Claude",
  "RULE-SET, Jetbrains, Using",
  "RULE-SET, Spotify, JP",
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

// 嗅探配置：完全采用原 Clash 配置
const snifferConfig = {
  "enable": true,
  "sniff": {
    "TLS": {
      "ports": [443],
      "override-destination": true
    },
    "HTTP": {
      "ports": [443],
      "override-destination": true
    }
  },
  "skip-domain": [
    "Mijia Cloud",
    "dlg.io.mi.com"
  ],
  "parse-pure-ip": true,
  "force-dns-mapping": true,
  "override-destination": true
};

// 程序入口
function main(config) {
  const proxyCount = config?.proxies?.length ?? 0;
  const proxyProviderCount =
    typeof config?.["proxy-providers"] === "object" ? Object.keys(config["proxy-providers"]).length : 0;
  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error("配置文件中未找到任何代理");
  }

  // 覆盖原配置中的 hosts、DNS 与内核参数
  config["hosts"] = hostsConfig;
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
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/chatgpt.svg"
    },
    {
      ...groupBaseOption,
      "name": "Claude",
      "type": "select",
      "proxies": ["US", "SG"],
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/claude.svg"
    },
    {
      ...groupBaseOption,
      "name": "Copilot",
      "type": "select",
      "proxies": ["US", "SG"],
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/bing.svg"
    },
    {
      ...groupBaseOption,
      "name": "SG",
      "type": "select",
      "proxies": ["SG Delay"],
      "include-all": true,
      "filter": "(?=.*(🇸🇬|新加坡|\\bSG|\\bSGP|\\bSingapore|狮城))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/sg.svg"
    },
    {
      ...groupBaseOption,
      "name": "HK",
      "type": "select",
      "proxies": ["HK Delay"],
      "include-all": true,
      "filter": "(?=.*(🇭🇰|香港|\\bHK|\\bHKG|\\bHong))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/hk.svg"
    },
    {
      ...groupBaseOption,
      "name": "US",
      "type": "select",
      "proxies": ["US Delay"],
      "include-all": true,
      "filter": "(?=.*(🇺🇸|美国|\\bUS|\\bUnited|\\bUSA))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/us.svg"
    },
    {
      ...groupBaseOption,
      "name": "JP",
      "type": "select",
      "proxies": ["JP Delay"],
      "include-all": true,
      "filter": "(?=.*(🇯🇵|日本|\\bJP|\\bJapan|\\bJapanese))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/jp.svg"
    },
    {
      ...groupBaseOption,
      "name": "SG Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇸🇬|新加坡|\\bSG|\\bSGP|\\bSingapore|狮城))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/sg.svg"
    },
    {
      ...groupBaseOption,
      "name": "HK Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇭🇰|香港|\\bHK|\\bHKG|\\bHong))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/hk.svg"
    },
    {
      ...groupBaseOption,
      "name": "US Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇺🇸|美国|\\bUS|\\bUnited|\\bUSA))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/us.svg"
    },
    {
      ...groupBaseOption,
      "name": "JP Delay",
      "type": "url-test",
      "tolerance": 100,
      "include-all": true,
      "filter": "(?=.*(🇯🇵|日本|\\bJP|\\bJapan|\\bJapanese))^(?!.*(0.1x|Game)).*",
      "icon": "https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev.github.io/refs/heads/main/docs/assets/icons/flags/jp.svg"
    }
  ];

  // 覆盖原配置中的规则与规则集
  config["rule-providers"] = ruleProviders;
  config["rules"] = rules;

  return config;
}