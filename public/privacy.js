const config=window.MONTHEND_CONFIG||{};
if(config.operatorName)document.getElementById('privacy-operator').textContent=config.operatorName;
if(config.contactUrl){try{const url=new URL(config.contactUrl);if(['https:','mailto:'].includes(url.protocol)){const a=document.createElement('a');a.href=url.href;a.textContent='お問い合わせ';document.getElementById('privacy-contact').append(a);}}catch{}}
