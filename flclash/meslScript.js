// 基础内核参数
const baseConfig = {
  "port": 7890,
  "socks-port": 7891,
  "redir-port": 7892,
  "mixed-port": 7893,
  "external-controller": "127.0.0.1:9090",
  "allow-lan": false,
  "mode": "Rule",
  "log-level": "info",
  "ipv6": false
};

// 国内DNS服务器
const domesticNameservers = [
  "223.5.5.5",
  "119.29.29.29",
  "114.114.114.114"
];

// 国外DNS服务器
const foreignNameservers = [
  "https://zone.rlose.com:39933/api-query/5cj7lrdiplhpey",
  "https://radar.rlose.com/api-query/5cj7lrdiplhpey"
];

const dnsConfig = {
  "enable": true,
  "listen": "0.0.0.0:7874",
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "use-hosts": true,
  "default-nameserver": [...domesticNameservers],
  "nameserver": [...foreignNameservers],
  "fake-ip-filter": [
    "*.lan",
    "*.linksys.com",
    "*.linksyssmartwifi.com",
    "swscan.apple.com",
    "mesu.apple.com",
    "swquery.apple.com",
    "swdownload.apple.com",
    "swcdn.apple.com",
    "swdist.apple.com",
    "*.msftconnecttest.com",
    "*.msftncsi.com",
    "xbox.*.microsoft.com",
    "xbox.*.*.microsoft.com",
    "+.xboxlive.com",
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
    "lens.l.google.com",
    "+.music.163.com",
    "+.126.net",
    "musicapi.taihe.com",
    "music.taihe.com",
    "songsearch.kugou.com",
    "trackercdn.kugou.com",
    "*.kuwo.cn",
    "api-jooxtt.sanook.com",
    "api.joox.com",
    "joox.com",
    "+.y.qq.com",
    "+.music.tc.qq.com",
    "aqqmusic.tc.qq.com",
    "+.stream.qqmusic.qq.com",
    "+.xiami.com",
    "+.music.migu.cn",
    "+.stun.*.*",
    "+.stun.*.*.*",
    "+.stun.*.*.*.*",
    "+.stun.*.*.*.*.*",
    "+.srv.nintendo.net",
    "*.n.n.srv.nintendo.net",
    "+.stun.playstation.net",
    "+.battlenet.com.cn",
    "+.wotgame.cn",
    "+.wggames.cn",
    "+.wowsgame.cn",
    "+.wargaming.net",
    "*.square-enix.com",
    "*.finalfantasyxiv.com",
    "*.ffxiv.com",
    "*.ff14.sdo.com",
    "ff.dorado.sdo.com",
    "localhost.ptlogin2.qq.com",
    "localhost.sec.qq.com",
    "proxy.golang.org",
    "+.qq.com",
    "+.baidu.com",
    "+.163.com",
    "+.126.net",
    "+.taobao.com",
    "+.jd.com",
    "+.tmall.com",
    "*.mcdn.bilivideo.cn",
    "+.nvidia.com",
    "+.nvidia.cn",
    "+.nvgs.nvidia.com",
    "+.nvgs.nvidia.cn",
    "shark007.net",
    "+.ts.net",
    "+.tailscale.com",
    "+.tailscale.io",
    "+.911-gt3-rs.com",
    "+.dirvt.com"
  ],
  "nameserver-policy": {
    "+.ts.net": "100.100.100.100"
  },
  "proxy-server-nameserver": [
    "udp://127.0.0.1:7874"
  ]
};

// 自定义 Hosts
const hostsConfig = {
  "fz9ra.911-gt3-rs.com": "5cj7lrdiplhpey.if5lu.dirvt.com",
  "aogf1.911-gt3-rs.com": "5cj7lrdiplhpey.iz689.dirvt.com",
  "mekk4.911-gt3-rs.com": "5cj7lrdiplhpey.ruv4w.dirvt.com",
  "q7hvd.911-gt3-rs.com": "5cj7lrdiplhpey.rmyz2.dirvt.com",
  "nyibw.911-gt3-rs.com": "5cj7lrdiplhpey.zzi1g.dirvt.com"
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

// 嗅探配置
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

  // 覆盖原配置中的基础参数
  Object.assign(config, baseConfig);

  // 覆盖原配置中DNS与Hosts
  config["dns"] = dnsConfig;
  config["hosts"] = hostsConfig;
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
