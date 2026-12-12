export const companyProfile = {
  legalName: "Shenzhen Yimi Life Technology Co., Ltd.",
  legalNameChinese: "深圳市亿米生命科技有限公司",
  foundingDate: "2017-10-10",
  foundingDateDisplay: "October 10, 2017",
  email: "Market@yimilife.com",
  contactName: "Linda",
  telephone: "+86 13530470052",
  manufacturingSiteArea: "2,000㎡",
  monthlyProductionCapacity: "150,000",
  addressChinese: "广东省深圳市坪山区龙田街道老坑社区青松路56号友利通科技工业厂区C栋302",
  address: {
    streetAddress:
      "Room 302, Building C, Youlitong Technology Industrial Plant, No. 56 Qingsong Road, Laokeng Community, Longtian Street, Pingshan District",
    addressLocality: "Shenzhen",
    addressRegion: "Guangdong",
    postalCode: "518118",
    addressCountry: "CN",
  },
} as const;

export const companyTelephoneHref = "tel:" + companyProfile.telephone.replace(/\s/g, "");
