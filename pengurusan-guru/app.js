(()=>{var pE=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CE=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},rb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},EE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,g=(o&15)<<2|l>>6,I=l&63;c||(I=64,a||(g=64)),n.push(t[h],t[d],t[g],t[I])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(CE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):rb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new GB;let g=i<<2|o>>4;if(n.push(g),l!==64){let I=o<<4&240|l>>2;if(n.push(I),d!==64){let p=l<<6&192|d;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},GB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},sb=function(r){let e=CE(r);return EE.encodeByteArray(e,!0)},HB=function(r){return sb(r).replace(/\./g,"")},wc=function(r){try{return EE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ib=()=>jB().__FIREBASE_DEFAULTS__,ab=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},ob=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ub=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,gE=new Set;function MB(r){gE.has(r)||(gE.add(r),console.warn(`[@firebase/util] ${r}`))}function cb(r){if(typeof r!="string")return!1;let e=ub.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function lb(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(MB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!ob.test(t))MB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];cb(s)||(MB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var hb=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&wc(r[1]);return e?lb(JSON.parse(e)):void 0},Ic=()=>{try{return pE()||ib()||ab()||hb()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},_E=r=>Ic()?.emulatorHosts?.[r];var qB=()=>Ic()?.config,KB=r=>Ic()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function yE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Qe())}function wE(){let r=Ic()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function IE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function DE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function TE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function bE(){let r=Qe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function $B(){return!wE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function JB(){return!wE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Dc(){try{return typeof indexedDB=="object"}catch{return!1}}function AE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bb="FirebaseError",Ut=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Bb,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Jn.prototype.create)}},Jn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?db(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new Ut(s,o,n)}};function db(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function gn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(mE(i)&&mE(a)){if(!gn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function mE(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ki(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function $i(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ji(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SE(r,e){let t=new UB(r,e);return t.subscribe.bind(t)}var UB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");fb(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=VB),s.error===void 0&&(s.error=VB),s.complete===void 0&&(s.complete=VB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function fb(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function VB(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PP=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Je(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ws(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Tc(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zB=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new qi;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gb(e))try{this.getOrInitializeService({instanceIdentifier:Is})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Is){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Is){return this.instances.has(e)}getOptions(e=Is){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:pb(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Is){return this.component?this.component.multipleInstances?e:Is:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function pb(r){return r===Is?void 0:r}function gb(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new zB(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RE;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(RE||(RE={}));var PE;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(PE||(PE={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mb=[],Ae;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Ae||(Ae={}));var Cb={debug:Ae.DEBUG,verbose:Ae.VERBOSE,info:Ae.INFO,warn:Ae.WARN,error:Ae.ERROR,silent:Ae.SILENT},Eb=Ae.INFO,_b={[Ae.DEBUG]:"log",[Ae.VERBOSE]:"log",[Ae.INFO]:"info",[Ae.WARN]:"warn",[Ae.ERROR]:"error"},yb=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=_b[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Dr=class{constructor(e){this.name=e,this._logLevel=Eb,this._logHandler=yb,this._userLogHandler=null,mb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Cb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ae.DEBUG,...e),this._logHandler(this,Ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ae.VERBOSE,...e),this._logHandler(this,Ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ae.INFO,...e),this._logHandler(this,Ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ae.WARN,...e),this._logHandler(this,Ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ae.ERROR,...e),this._logHandler(this,Ae.ERROR,...e)}};var wb=(r,e)=>e.some(t=>r instanceof t),NE,kE;function Ib(){return NE||(NE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Db(){return kE||(kE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var OE=new WeakMap,QB=new WeakMap,xE=new WeakMap,WB=new WeakMap,XB=new WeakMap;function Tb(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(vn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&OE.set(t,r)}).catch(()=>{}),XB.set(e,r),e}function bb(r){if(QB.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});QB.set(r,e)}var YB={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return QB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||xE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return vn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function LE(r){YB=r(YB)}function Ab(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Ac(this),e,...t);return xE.set(n,e.sort?e.sort():[e]),vn(n)}:Db().includes(r)?function(...e){return r.apply(Ac(this),e),vn(OE.get(this))}:function(...e){return vn(r.apply(Ac(this),e))}}function vb(r){return typeof r=="function"?Ab(r):(r instanceof IDBTransaction&&bb(r),wb(r,Ib())?new Proxy(r,YB):r)}function vn(r){if(r instanceof IDBRequest)return Tb(r);if(WB.has(r))return WB.get(r);let e=vb(r);return e!==r&&(WB.set(r,e),XB.set(e,r)),e}var Ac=r=>XB.get(r);function ME(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=vn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(vn(a.result),c.oldVersion,c.newVersion,vn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var Sb=["get","getKey","getAll","getAllKeys","count"],Rb=["put","add","delete","clear"],ZB=new Map;function FE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(ZB.get(e))return ZB.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=Rb.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Sb.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return ZB.set(e,i),i}LE(r=>({...r,get:(e,t,n)=>FE(e,t)||r.get(e,t,n),has:(e,t)=>!!FE(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var td=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Pb(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function Pb(r){return r.getComponent()?.type==="VERSION"}var nd="@firebase/app",VE="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sn=new Dr("@firebase/app"),Nb="@firebase/app-compat",kb="@firebase/analytics-compat",Ob="@firebase/analytics",xb="@firebase/app-check-compat",Lb="@firebase/app-check",Fb="@firebase/auth",Mb="@firebase/auth-compat",Vb="@firebase/crashlytics",Gb="@firebase/database",Ub="@firebase/data-connect",Hb="@firebase/database-compat",jb="@firebase/functions",qb="@firebase/functions-compat",Kb="@firebase/installations",$b="@firebase/installations-compat",Jb="@firebase/messaging",zb="@firebase/messaging-compat",Wb="@firebase/performance",Qb="@firebase/performance-compat",Yb="@firebase/remote-config",Xb="@firebase/remote-config-compat",Zb="@firebase/storage",e0="@firebase/storage-compat",t0="@firebase/firestore",n0="@firebase/ai",r0="@firebase/firestore-compat",s0="firebase",i0="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sc="[DEFAULT]",a0={[nd]:"fire-core",[Nb]:"fire-core-compat",[Ob]:"fire-analytics",[kb]:"fire-analytics-compat",[Lb]:"fire-app-check",[xb]:"fire-app-check-compat",[Fb]:"fire-auth",[Mb]:"fire-auth-compat",[Vb]:"fire-cls",[Gb]:"fire-rtdb",[Ub]:"fire-data-connect",[Hb]:"fire-rtdb-compat",[jb]:"fire-fn",[qb]:"fire-fn-compat",[Kb]:"fire-iid",[$b]:"fire-iid-compat",[Jb]:"fire-fcm",[zb]:"fire-fcm-compat",[Wb]:"fire-perf",[Qb]:"fire-perf-compat",[Yb]:"fire-rc",[Xb]:"fire-rc-compat",[Zb]:"fire-gcs",[e0]:"fire-gcs-compat",[t0]:"fire-fst",[r0]:"fire-fst-compat",[n0]:"fire-vertex","fire-js":"fire-js",[s0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rc=new Map,o0=new Map,rd=new Map;function GE(r,e){try{r.container.addComponent(e)}catch(t){Sn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Tr(r){let e=r.name;if(rd.has(e))return Sn.debug(`There were multiple attempts to register component ${e}.`),!1;rd.set(e,r);for(let t of Rc.values())GE(t,r);for(let t of o0.values())GE(t,r);return!0}function zi(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function qE(r,e,t=Sc){zi(r,e).clearInstance(t)}function Yt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var u0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},zn=new Jn("app","Firebase",u0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sd=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new sn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw zn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var br=i0;function ud(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Sc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw zn.create("bad-app-name",{appName:String(s)});if(t||(t=qB()),!t)throw zn.create("no-options");let i=Rc.get(s);if(i)if(gn(t,i.options)){if(gn(n,i.config))return i;throw zn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw zn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new bc(s);for(let c of rd.values())a.addComponent(c);let o=new sd(t,n,a);return Rc.set(s,o),o}function cd(r=Sc){let e=Rc.get(r);if(!e&&r===Sc&&qB())return ud();if(!e)throw zn.create("no-app",{appName:r});return e}function mn(r,e,t){let n=a0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Sn.warn(a.join(" "));return}Tr(new sn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var c0="firebase-heartbeat-database",l0=1,wo="firebase-heartbeat-store",ed=null;function KE(){return ed||(ed=ME(c0,l0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(wo)}catch(t){console.warn(t)}}}}).catch(r=>{throw zn.create("idb-open",{originalErrorMessage:r.message})})),ed}async function h0(r){try{let t=(await KE()).transaction(wo),n=await t.objectStore(wo).get($E(r));return await t.done,n}catch(e){if(e instanceof Ut)Sn.warn(e.message);else{let t=zn.create("idb-get",{originalErrorMessage:e?.message});Sn.warn(t.message)}}}async function UE(r,e){try{let n=(await KE()).transaction(wo,"readwrite");await n.objectStore(wo).put(e,$E(r)),await n.done}catch(t){if(t instanceof Ut)Sn.warn(t.message);else{let n=zn.create("idb-set",{originalErrorMessage:t?.message});Sn.warn(n.message)}}}function $E(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B0=1024,d0=30,id=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ad(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=HE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>d0){let s=p0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Sn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=HE(),{heartbeatsToSend:t,unsentEntries:n}=f0(this._heartbeatsCache.heartbeats),s=HB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Sn.warn(e),""}}};function HE(){return new Date().toISOString().substring(0,10)}function f0(r,e=B0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),jE(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),jE(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var ad=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Dc()?AE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await h0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return UE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return UE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function jE(r){return HB(JSON.stringify({version:2,heartbeats:r})).length}function p0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g0(r){Tr(new sn("platform-logger",e=>new td(e),"PRIVATE")),Tr(new sn("heartbeat",e=>new id(e),"PRIVATE")),mn(nd,VE,r),mn(nd,VE,"esm2020"),mn("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var od="firebase-js-sdk-policy",m0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],vc,JE=!1;function zE(r){if(!m0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function C0(){if(vc===void 0){vc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{vc=r.createPolicy(od,{createScriptURL:zE})}catch{JE=!0}}return vc}function WE(r,e){zE(e);let t=C0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw JE&&Sn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${od}" Trusted Types policy. To fix this, add "${od}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */g0("");var E0="firebase",_0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */mn(E0,_0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var m_=g_,C_=new Jn("auth","Firebase",g_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fc=new Dr("@firebase/auth");function To(r,...e){Fc.logLevel<=Ae.WARN&&Fc.warn(`Auth (${br}): ${r}`,...e)}function Nc(r,...e){Fc.logLevel<=Ae.ERROR&&Fc.error(`Auth (${br}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cn(r,...e){throw kd(r,...e)}function an(r,...e){return kd(r,...e)}function Po(r,e,t){let n={...m_(),[e]:t};return new Jn("auth","Firebase",n).create(e,{appName:r.name})}function Ds(r){return Po(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function y0(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&Cn(r,"argument-error"),Po(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function kd(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return C_.create(r,...e)}function Be(r,e,...t){if(!r)throw kd(e,...t)}function Rn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Nc(e),new Error(e)}function Ts(r,e){r||Rn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gd(){return typeof self<"u"&&self.location?.href||""}function w0(){return QE()==="http:"||QE()==="https:"}function QE(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(w0()||DE()||"connection"in navigator)?navigator.onLine:!0}function D0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bs=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ts(t>e,"Short delay should be less than long delay!"),this.isMobile=yE()||TE()}get(){return I0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Od(r,e){Ts(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Rn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Rn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Rn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var b0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],A0=new bs(3e4,6e4),E_=new WeakMap;function v0(r){return r instanceof Ut?E_.get(r):void 0}function lt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function At(r,e,t,n,s={}){return __(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=Ki({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return IE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&ws(r.emulatorConfig.host)&&(l.credentials="include"),Mc.fetch()(await y_(r,r.config.apiHost,t,o),l)})}async function __(r,e,t){r._canInitEmulator=!1;let n={...T0,...e};try{let s=new md(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Do(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=Do(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=Do(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=Do(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?Po(r,d,l):an(r,d)}throw i.ok||E_.set(h,i.status),h}}catch(s){if(s instanceof Ut)throw s;Cn(r,"network-request-failed",{message:String(s)})}}async function Ns(r,e,t,n,s={}){let i=await At(r,e,t,n,s);return"mfaPendingCredential"in i&&Cn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function y_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?Od(r.config,s):`${r.config.apiScheme}://${s}`;return b0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function S0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var md=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(an(this.auth,"network-request-failed")),A0.get())})}};function Do(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=an(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YE(r){return r!==void 0&&r.enterprise!==void 0}var Vc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return S0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function w_(r,e){return At(r,"GET","/v2/recaptchaConfig",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R0(r,e){return At(r,"POST","/v1/accounts:delete",e)}async function Gc(r,e){return At(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bo(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function I_(r,e=!1){let t=Je(r),n=await t.getIdToken(e),s=xd(n);Be(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:bo(ld(s.auth_time)),issuedAtTime:bo(ld(s.iat)),expirationTime:bo(ld(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function ld(r){return Number(r)*1e3}function xd(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Nc("JWT malformed, contained fewer than 3 sections"),null;try{let s=wc(t);return s?JSON.parse(s):(Nc("Failed to decode base64 JWT payload"),null)}catch(s){return Nc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function XE(r){let e=xd(r);return Be(e,"internal-error"),Be(typeof e.exp<"u","internal-error"),Be(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function No(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Ld(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Ld(r){return r instanceof Ut?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Ld(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=v0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ko=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=bo(this.lastLoginAt),this.creationTime=bo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uc(r){let e=r.auth,t=await r.getIdToken(),n=await No(r,Gc(e,{idToken:t}));Be(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?T_(s.providerUserInfo):[],a=P0(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new ko(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function D_(r){let e=Je(r);await Uc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function P0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function T_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function N0(r,e){let t=await __(r,{},async()=>{let n=Ki({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await y_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&ws(r.emulatorConfig.host)&&(c.credentials="include"),Mc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function k0(r,e){return At(r,"POST","/v2/accounts:revokeToken",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Be(e.idToken,"internal-error"),Be(typeof e.idToken<"u","internal-error"),Be(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):XE(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Be(e.length!==0,"internal-error");let t=XE(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Be(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await N0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(Be(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(Be(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(Be(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Rn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ar(r,e){Be(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Wn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Cd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ko(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await No(this,this.stsTokenManager.getToken(this.auth,e));if(Be(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){To(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return I_(this,e)}reload(){return D_(this)}_assign(e){this!==e&&(Be(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Be(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Uc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Yt(this.auth.app))return Promise.reject(Ds(this.auth));let e=await this.getIdToken();return await No(this,R0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:g,isAnonymous:I,providerData:p,stsTokenManager:k}=t;Be(d&&k,e,"internal-error");let x=Ao.fromJSON(this.name,k);Be(typeof d=="string",e,"internal-error"),Ar(n,e.name),Ar(s,e.name),Be(typeof g=="boolean",e,"internal-error"),Be(typeof I=="boolean",e,"internal-error"),Ar(i,e.name),Ar(a,e.name),Ar(o,e.name),Ar(c,e.name),Ar(l,e.name),Ar(h,e.name);let $=new r({uid:d,auth:e,email:s,emailVerified:g,displayName:n,isAnonymous:I,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:x,createdAt:l,lastLoginAt:h});return p&&Array.isArray(p)&&($.providerData=p.map(ee=>({...ee}))),c&&($._redirectEventId=c),$}static async _fromIdTokenResponse(e,t,n=!1){let s=new Ao;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Uc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];Be(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?T_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new Ao;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ko(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ZE=new Map;function Qn(r){Ts(r instanceof Function,"Expected a class definition");let e=ZE.get(r);return e?(Ts(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,ZE.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Hc.type="NONE";var Ed=Hc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kc(r,e,t){return`firebase:${r}:${e}:${t}`}var vo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=kc(this.userKey,i.apiKey,a),this.fullPersistenceKey=kc("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Wn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Gc(this.auth,{idToken:e}).catch(()=>{});return t?Wn._fromGetAccountInfoResponse(this.auth,t,e):null}return Wn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Qn(Ed),e,n);let s=kc(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let p of t){let k=null;try{k=await p._get(s)}catch{o.add(p);continue}if(k)try{let x;if(typeof k=="string"){let $=await Gc(e,{idToken:k}).catch(()=>{});if(!$)break;x=await Wn._fromGetAccountInfoResponse(e,$,k)}else x=Wn._fromJSON(e,k);i=x,a=p;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:k,timedOut:x}=await p._probeAvailability();if(k)return p;x&&(o.add(p),c.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),h=l[0]||Qn(Ed),d=null;a&&i&&(a!==h&&(d=i),h=a);let g=c.has(h)?i:null,I=l.filter(p=>p._shouldAllowMigration);return!h._shouldAllowMigration||!I.length&&!c.has(h)?new r(h,e,n,g):(c.has(h)||(h=I[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==h&&!o.has(p))try{await p._remove(s)}catch{}})),new r(h,e,n,g))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function e_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(S_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(b_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(P_(e))return"Blackberry";if(N_(e))return"Webos";if(A_(e))return"Safari";if((e.includes("chrome/")||v_(e))&&!e.includes("edge/"))return"Chrome";if(R_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function b_(r=Qe()){return/firefox\//i.test(r)}function A_(r=Qe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function v_(r=Qe()){return/crios\//i.test(r)}function S_(r=Qe()){return/iemobile/i.test(r)}function R_(r=Qe()){return/android/i.test(r)}function P_(r=Qe()){return/blackberry/i.test(r)}function N_(r=Qe()){return/webos/i.test(r)}function Fd(r=Qe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function O0(r=Qe()){return Fd(r)&&!!window.navigator?.standalone}function x0(){return bE()&&document.documentMode===10}function k_(r=Qe()){return Fd(r)||R_(r)||N_(r)||P_(r)||/windows phone/i.test(r)||S_(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function O_(r,e=[]){let t;switch(r){case"Browser":t=e_(Qe());break;case"Worker":t=`${e_(Qe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${br}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _d=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function L0(r,e={}){return At(r,"GET","/v2/passwordPolicy",lt(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F0=6,yd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??F0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wd=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new jc(this),this.idTokenSubscription=new jc(this),this.beforeStateQueue=new _d(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=C_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Qn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await vo.create(this,e)}catch(n){To(`Failed to initialize persistence: ${n}`),this.persistenceManager=await vo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){To(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&Be(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Gc(this,{idToken:e}),n=await Wn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Yt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return Be(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Uc(e)}catch(i){if(Ld(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=D0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Yt(this.app))return Promise.reject(Ds(this));let t=e?Je(e):null;return t&&Be(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Be(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Yt(this.app)?Promise.reject(Ds(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Yt(this.app)?Promise.reject(Ds(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Qn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await L0(this),t=new yd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Jn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await k0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Qn(e)||this._popupRedirectResolver;Be(t,this,"argument-error"),this.redirectPersistenceManager=await vo.create(this,[Qn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=Po(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&Be(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(Be(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=Po(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Be(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=O_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Yt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&To(`Error while retrieving App Check token: ${e.error}`),e?.token}};function ks(r){return Je(r)}var jc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=SE(t=>this.observer=t)}get next(){return Be(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var al={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function M0(r){al=r}function x_(r){return al.loadJS(r)}function V0(){return al.recaptchaEnterpriseScript}function G0(){return al.gapiScript}function L_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Id=class{constructor(){this.enterprise=new Dd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Dd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U0="recaptcha-enterprise",So="NO_RECAPTCHA",t_="onFirebaseAuthREInstanceReady",Oo=class r{constructor(e){this.type=U0,this.auth=ks(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{w_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Vc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;YE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(So)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Id().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&YE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=V0();c.length!==0&&(c+=o+`&onload=${t_}`),r.scriptInjectionDeferred=new qi,window[t_]=()=>{r.scriptInjectionDeferred?.resolve()},x_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Oo.scriptInjectionDeferred=null;async function Io(r,e,t,n=!1,s=!1){let i=new Oo(r),a;if(s)a=So;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Ro(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Io(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Io(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Io(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Io(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Io(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function H0(r){let e=ks(r),t=await w_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Vc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Oo(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F_(r,e){let t=zi(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(gn(i,e??{}))return s;Cn(s,"already-initialized")}return t.initialize({options:e})}function j0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Qn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function M_(r,e,t){let n=ks(r);Be(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=V_(e),{host:a,port:o}=q0(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){Be(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),Be(gn(l,n.config.emulator)&&gn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,ws(a)?Tc(`${i}//${a}${c}`):s||K0()}function V_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function q0(r){let e=V_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:n_(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:n_(a)}}}function n_(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function K0(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var As=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Rn("not implemented")}_getIdTokenResponse(e){return Rn("not implemented")}_linkToIdToken(e,t){return Rn("not implemented")}_getReauthenticationResolver(e){return Rn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $0(r,e){return At(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function J0(r,e){return Ns(r,"POST","/v1/accounts:signInWithPassword",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z0(r,e){return Ns(r,"POST","/v1/accounts:signInWithEmailLink",lt(r,e))}async function W0(r,e){return Ns(r,"POST","/v1/accounts:signInWithEmailLink",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xo=class r extends As{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ro(e,t,"signInWithPassword",J0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return z0(e,{email:this._email,oobCode:this._password});default:Cn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ro(e,n,"signUpPassword",$0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return W0(e,{idToken:t,email:this._email,oobCode:this._password});default:Cn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wi(r,e){return Ns(r,"POST","/v1/accounts:signInWithIdp",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Q0="http://localhost",vs=class r extends As{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Cn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Wi(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Wi(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Wi(e,t)}buildRequest(){let e={requestUri:Q0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ki(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function r_(r,e){return At(r,"POST","/v1/accounts:sendVerificationCode",lt(r,e))}async function Y0(r,e){return Ns(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,e))}async function X0(r,e){let t=await Ns(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,e));if(t.temporaryProof)throw Do(r,"account-exists-with-different-credential",t);return t}var Z0={USER_NOT_FOUND:"user-not-found"};async function eA(r,e){let t={...e,operation:"REAUTH"};return Ns(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,t),Z0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lo=class r extends As{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Y0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return X0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return eA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tA(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function nA(r){let e=$i(Ji(r)).link,t=e?$i(Ji(e)).deep_link_id:null,n=$i(Ji(r)).deep_link_id;return(n?$i(Ji(n)).link:null)||n||t||e||r}var qc=class r{constructor(e){let t=$i(Ji(e)),n=t.apiKey??null,s=t.oobCode??null,i=tA(t.mode??null);Be(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=nA(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return xo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=qc.parseLink(t);return Be(n,"argument-error"),xo._fromEmailAndCode(e,n.code,n.tenantId)}};Yi.PROVIDER_ID="password";Yi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Yi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=class extends Fo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mo=class r extends Ss{constructor(){super("facebook.com")}static credential(e){return vs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Mo.FACEBOOK_SIGN_IN_METHOD="facebook.com";Mo.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rs=class r extends Ss{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return vs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Rs.GOOGLE_SIGN_IN_METHOD="google.com";Rs.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class r extends Ss{constructor(){super("github.com")}static credential(e){return vs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Vo.GITHUB_SIGN_IN_METHOD="github.com";Vo.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Go=class r extends Ss{constructor(){super("twitter.com")}static credential(e,t){return vs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};Go.TWITTER_SIGN_IN_METHOD="twitter.com";Go.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uo=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await Wn._fromIdTokenResponse(e,n,s),a=s_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=s_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function s_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Td=class r extends Ut{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function G_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Td._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rA(r,e,t=!1){let n=await No(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Uo._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sA(r,e,t=!1){let{auth:n}=r;if(Yt(n.app))return Promise.reject(Ds(n));let s="reauthenticate";try{let i=await No(r,G_(n,s,e,r),t);Be(i.idToken,n,"internal-error");let a=xd(i.idToken);Be(a,n,"internal-error");let{sub:o}=a;return Be(r.uid===o,n,"user-mismatch"),Uo._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&Cn(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iA(r,e,t=!1){if(Yt(r.app))return Promise.reject(Ds(r));let n="signIn",s=await G_(r,n,e),i=await Uo._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U_(r,e,t,n){return Je(r).onIdTokenChanged(e,t,n)}function H_(r,e,t){return Je(r).beforeAuthStateChanged(e,t)}function Md(r,e,t,n){return Je(r).onAuthStateChanged(e,t,n)}function Vd(r){return Je(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function i_(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:start",lt(r,e))}function aA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:finalize",lt(r,e))}function oA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:start",lt(r,e))}function uA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:finalize",lt(r,e))}var Kc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $c=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Kc,"1"),this.storage.removeItem(Kc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cA=1e3,lA=10,Jc=class extends $c{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=k_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);x0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,lA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},cA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Jc.type="LOCAL";var j_=Jc;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hA=1e3;function hd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Bd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var bd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Bd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:hd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Bd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=Bd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(g=>g.name===n);h&&t(h.value),l.deleted.find(g=>g.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=hd(n),i=setInterval(()=>{let o=hd(n);o!==s&&(t(o),s=o)},hA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};bd.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class extends $c{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};zc.type="SESSION";var Gd=zc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wc=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await BA(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Wc.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ud(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ad=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Ud("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let g=d;if(g.data.eventId===l)switch(g.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(g.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pn(){return window}function dA(r){Pn().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q_(){return typeof Pn().WorkerGlobalScope<"u"&&typeof Pn().importScripts=="function"}async function fA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pA(){return navigator?.serviceWorker?.controller||null}function gA(){return q_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var K_="firebaseLocalStorageDb",mA=1,Xi="firebaseLocalStorage",Qc="fbase_key",a_="firebase:auth:idb",CA=800,EA=3,o_=800,qo=2500,Qi="DB_TIMEOUT",Ps=class{constructor(e){this.request=e}toPromise(e=qo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Qi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function ol(r,e){return r.transaction([Xi],e?"readwrite":"readonly").objectStore(Xi)}function _A(){let r=indexedDB.deleteDatabase(K_);return new Ps(r).toPromise()}function $_(){let r=indexedDB.open(K_,mA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Qi)))},qo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Xi,{keyPath:Qc})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Xi))n=!0,e(i);else{i.close();try{await _A();let a=await $_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function yA(r,e,t,n=qo){let s=ol(r,!0).put({[Qc]:e,value:t});return new Ps(s).toPromise(n)}async function wA(r,e){let t=ol(r,!1).get(e),n=await new Ps(t).toPromise();return n===void 0?null:n.value}function IA(r,e,t=qo){let n=ol(r,!0).delete(e);return new Ps(n).toPromise(t)}function DA(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function u_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function dd(r,e,t,n=qo){let s=r.transaction([Xi],"readwrite"),i=s.objectStore(Xi);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(Qi))}},n),g=p=>{c||(c=!0,clearTimeout(d),a(p))},I=p=>{c||(c=!0,clearTimeout(d),o(p))};try{s.addEventListener("complete",()=>{l&&g(h)}),s.addEventListener("error",()=>I(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>I(DA(s)));let p=i.get(e);p.addEventListener("error",()=>I(p.error)),p.addEventListener("success",()=>{if(!c)try{let k=p.result,x=k?.value??null,{request:$,changed:ee}=t(i,k);if(!$){h={changed:!1,skipped:!0,existingValue:x},l=!0;return}h={changed:ee,skipped:!1,existingValue:x},$.addEventListener("error",()=>I($.error)),$.addEventListener("success",()=>{l=!0})}catch(k){try{s.abort()}catch{}I(k)}})}catch(p){I(p)}})}var Yc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=$_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===Qi||!t()||n++>EA)throw a}}}async initializeServiceWorkerMessaging(){return q_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Wc._getInstance(gA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await fA(),!this.activeServiceWorker)return;this.sender=new Ad(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await yA(e,Kc,"1",o_),await IA(e,Kc,o_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Qi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>dd(i,e,(a,o)=>({changed:u_(o,t),request:a.put({[Qc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>dd(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:u_(c,t),request:o.put({[Qc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>wA(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Qi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>dd(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=ol(i,!1).getAll();return new Ps(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&To(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(a_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(a_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},CA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Yc.type="LOCAL";var J_=Yc;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function c_(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:start",lt(r,e))}function TA(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:finalize",lt(r,e))}function bA(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:finalize",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rN=L_("rcb"),sN=new bs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oc="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function AA(r,e,t){if(!r._getRecaptchaConfig())try{await H0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){Be(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ro(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===So){Be(t?.type===Oc,l,"argument-error");let d=await fd(l,h,t);return i_(l,d)}return i_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{Be(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;Be(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ro(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===So){Be(t?.type===Oc,h,"argument-error");let g=await fd(h,d,t);return c_(h,g)}return c_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ro(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===So){Be(t?.type===Oc,c,"argument-error");let h=await fd(c,l,t);return r_(c,h)}return r_(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function fd(r,e,t){Be(t.type===Oc,r,"argument-error");let n=await t.verify();Be(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ho=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=ks(e)}verifyPhoneNumber(e,t){return AA(this.auth,e,Je(t))}static credential(e,t){return Lo._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Lo._fromTokenResponse(t,n):null}};Ho.PROVIDER_ID="phone";Ho.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z_(r,e){return e?Qn(e):(Be(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jo=class extends As{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Wi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Wi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function vA(r){return iA(r.auth,new jo(r),r.bypassAuthState)}function SA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),sA(t,new jo(r),r.bypassAuthState)}async function RA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),rA(t,new jo(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xc=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return vA;case"linkViaPopup":case"linkViaRedirect":return RA;case"reauthViaPopup":case"reauthViaRedirect":return SA;default:Cn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PA=new bs(2e3,1e4);async function Hd(r,e,t){if(Yt(r.app))return Promise.reject(an(r,"operation-not-supported-in-this-environment"));let n=ks(r);y0(r,e,Fo);let s=z_(n,t);return new Zc(n,"signInViaPopup",e,s).executeNotNull()}var Zc=class r extends Xc{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Be(e,this.auth,"internal-error"),e}async onExecution(){Ts(this.filter.length===1,"Popup operations only handle one event");let e=Ud();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(an(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(an(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(an(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,PA.get())}};e()}};Zc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NA="pendingRedirect",xc=new Map,vd=class extends Xc{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=xc.get(this.auth._key());if(!e){try{let n=await kA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}xc.set(this.auth._key(),e)}return this.bypassAuthState||xc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function kA(r,e){let t=LA(e),n=xA(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function OA(r,e){xc.set(r._key(),e)}function xA(r){return Qn(r._redirectPersistence)}function LA(r){return kc(NA,r.config.apiKey,r.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FA(r,e,t=!1){if(Yt(r.app))return Promise.reject(Ds(r));let n=ks(r),s=z_(n,e),a=await new vd(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MA=600*1e3,Sd=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!VA(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!W_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(an(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=MA&&this.cachedEventUids.clear(),this.cachedEventUids.has(l_(e))}saveEventToCache(e){this.cachedEventUids.add(l_(e)),this.lastProcessedEventTime=Date.now()}};function l_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function W_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function VA(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return W_(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GA(r,e={}){return At(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var UA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,HA=/^https?/;async function jA(r){if(r.config.emulator)return;let{authorizedDomains:e}=await GA(r);for(let t of e)try{if(qA(t))return}catch{}Cn(r,"unauthorized-domain")}function qA(r){let e=gd(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!HA.test(t))return!1;if(UA.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KA=new bs(3e4,6e4);function h_(){let r=Pn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function $A(r){return new Promise((e,t)=>{function n(){h_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{h_(),t(an(r,"network-request-failed"))},timeout:KA.get()})}if(Pn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Pn().gapi?.load)n();else{let s=L_("iframefcb");return Pn()[s]=()=>{gapi.load?n():t(an(r,"network-request-failed"))},x_(`${G0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Lc=null,e})}var Lc=null;function JA(r){return Lc=Lc||$A(r),Lc}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zA=new bs(5e3,15e3),WA="__/auth/iframe",QA="emulator/auth/iframe",YA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},XA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function ZA(r){let e=r.config;Be(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?Od(e,QA):`https://${r.config.authDomain}/${WA}`,n={apiKey:e.apiKey,appName:r.name,v:br},s=XA.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${Ki(n).slice(1)}`}async function ev(r){let e=await JA(r),t=Pn().gapi;return Be(t,r,"internal-error"),e.open({where:document.body,url:ZA(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:YA,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=an(r,"network-request-failed"),o=Pn().setTimeout(()=>{i(a)},zA.get());function c(){Pn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},nv=500,rv=600,sv="_blank",iv="http://localhost",el=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function av(r,e,t,n=nv,s=rv){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...tv,width:n.toString(),height:s.toString(),top:i,left:a},l=Qe().toLowerCase();t&&(o=v_(l)?sv:t),b_(l)&&(e=e||iv,c.scrollbars="yes");let h=Object.entries(c).reduce((g,[I,p])=>`${g}${I}=${p},`,"");if(O0(l)&&o!=="_self")return ov(e||"",o),new el(null);let d=window.open(e||"",o,h);Be(d,r,"popup-blocked");try{d.focus()}catch{}return new el(d)}function ov(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uv="__/auth/handler",cv="emulator/auth/handler",lv=encodeURIComponent("fac");async function B_(r,e,t,n,s,i){Be(r.config.authDomain,r,"auth-domain-config-required"),Be(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:br,eventId:s};if(e instanceof Fo){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",vE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof Ss){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${lv}=${encodeURIComponent(c)}`:"";return`${hv(r)}?${Ki(o).slice(1)}${l}`}function hv({config:r}){return r.emulator?Od(r,cv):`https://${r.authDomain}/${uv}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pd="webStorageSupport",Rd=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Gd,this._completeRedirectFn=FA,this._overrideRedirectResult=OA}async _openPopup(e,t,n,s){Ts(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await B_(e,t,n,gd(),s);return av(e,i,Ud())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await B_(e,t,n,gd(),s);return dA(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Ts(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await ev(e),n=new Sd(e);return t.register("authEvent",s=>(Be(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(pd,{type:pd},s=>{let i=s?.[0]?.[pd];i!==void 0&&t(!!i),Cn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=jA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return k_()||A_()||Fd()}},Q_=Rd,tl=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Rn("unexpected MultiFactorSessionType")}}},Pd=class r extends tl{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return aA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return TA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},nl=class{constructor(){}static assertion(e){return Pd._fromCredential(e)}};nl.FACTOR_ID="phone";var rl=class{static assertionForEnrollment(e,t){return sl._fromSecret(e,t)}static assertionForSignIn(e,t){return sl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;Be(typeof t.user?.auth<"u","internal-error");let n=await oA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return il._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};rl.FACTOR_ID="totp";var sl=class r extends tl{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return Be(typeof this.secret<"u",e,"argument-error"),uA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Be(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return bA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},il=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Pc(e)||Pc(t))&&(n=!0),n&&(Pc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Pc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Pc(r){return typeof r>"u"||r?.length===0}var d_="@firebase/auth",f_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nd=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Be(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bv(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function dv(r){Tr(new sn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;Be(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:O_(r)},l=new wd(n,s,i,c);return j0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Tr(new sn("auth-internal",e=>{let t=ks(e.getProvider("auth").getImmediate());return(n=>new Nd(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),mn(d_,f_,Bv(r)),mn(d_,f_,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fv(){return document.getElementsByTagName("head")?.[0]??document}function pv(r){return new Promise((e,t)=>{let n=document.createElement("script");try{WE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=an("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",fv().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gv=300,mv=KB("authIdTokenMaxAge")||gv,p_=null,Cv=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>mv)return;let s=t?.token;p_!==s&&(p_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function jd(r=cd()){let e=zi(r,"auth");if(e.isInitialized())return e.getImmediate();let t=F_(r,{popupRedirectResolver:Q_,persistence:[J_,j_,Gd]}),n=KB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=Cv(i.toString());H_(t,a,()=>a(t.currentUser)),U_(t,o=>a(o))}}let s=_E("auth");return s&&M_(t,`http://${s}`),t}M0({loadJS:pv,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});dv("Browser");var Y_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},X_={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Yn,qd;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(R,T){function b(){}b.prototype=T.prototype,R.F=T.prototype,R.prototype=new b,R.prototype.constructor=R,R.D=function(P,S,M){for(var v=Array(arguments.length-2),Et=2;Et<arguments.length;Et++)v[Et-2]=arguments[Et];return T.prototype[S].apply(P,v)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(R,T,b){b||(b=0);let P=Array(16);if(typeof T=="string")for(var S=0;S<16;++S)P[S]=T.charCodeAt(b++)|T.charCodeAt(b++)<<8|T.charCodeAt(b++)<<16|T.charCodeAt(b++)<<24;else for(S=0;S<16;++S)P[S]=T[b++]|T[b++]<<8|T[b++]<<16|T[b++]<<24;T=R.g[0],b=R.g[1],S=R.g[2];let M=R.g[3],v;v=T+(M^b&(S^M))+P[0]+3614090360&4294967295,T=b+(v<<7&4294967295|v>>>25),v=M+(S^T&(b^S))+P[1]+3905402710&4294967295,M=T+(v<<12&4294967295|v>>>20),v=S+(b^M&(T^b))+P[2]+606105819&4294967295,S=M+(v<<17&4294967295|v>>>15),v=b+(T^S&(M^T))+P[3]+3250441966&4294967295,b=S+(v<<22&4294967295|v>>>10),v=T+(M^b&(S^M))+P[4]+4118548399&4294967295,T=b+(v<<7&4294967295|v>>>25),v=M+(S^T&(b^S))+P[5]+1200080426&4294967295,M=T+(v<<12&4294967295|v>>>20),v=S+(b^M&(T^b))+P[6]+2821735955&4294967295,S=M+(v<<17&4294967295|v>>>15),v=b+(T^S&(M^T))+P[7]+4249261313&4294967295,b=S+(v<<22&4294967295|v>>>10),v=T+(M^b&(S^M))+P[8]+1770035416&4294967295,T=b+(v<<7&4294967295|v>>>25),v=M+(S^T&(b^S))+P[9]+2336552879&4294967295,M=T+(v<<12&4294967295|v>>>20),v=S+(b^M&(T^b))+P[10]+4294925233&4294967295,S=M+(v<<17&4294967295|v>>>15),v=b+(T^S&(M^T))+P[11]+2304563134&4294967295,b=S+(v<<22&4294967295|v>>>10),v=T+(M^b&(S^M))+P[12]+1804603682&4294967295,T=b+(v<<7&4294967295|v>>>25),v=M+(S^T&(b^S))+P[13]+4254626195&4294967295,M=T+(v<<12&4294967295|v>>>20),v=S+(b^M&(T^b))+P[14]+2792965006&4294967295,S=M+(v<<17&4294967295|v>>>15),v=b+(T^S&(M^T))+P[15]+1236535329&4294967295,b=S+(v<<22&4294967295|v>>>10),v=T+(S^M&(b^S))+P[1]+4129170786&4294967295,T=b+(v<<5&4294967295|v>>>27),v=M+(b^S&(T^b))+P[6]+3225465664&4294967295,M=T+(v<<9&4294967295|v>>>23),v=S+(T^b&(M^T))+P[11]+643717713&4294967295,S=M+(v<<14&4294967295|v>>>18),v=b+(M^T&(S^M))+P[0]+3921069994&4294967295,b=S+(v<<20&4294967295|v>>>12),v=T+(S^M&(b^S))+P[5]+3593408605&4294967295,T=b+(v<<5&4294967295|v>>>27),v=M+(b^S&(T^b))+P[10]+38016083&4294967295,M=T+(v<<9&4294967295|v>>>23),v=S+(T^b&(M^T))+P[15]+3634488961&4294967295,S=M+(v<<14&4294967295|v>>>18),v=b+(M^T&(S^M))+P[4]+3889429448&4294967295,b=S+(v<<20&4294967295|v>>>12),v=T+(S^M&(b^S))+P[9]+568446438&4294967295,T=b+(v<<5&4294967295|v>>>27),v=M+(b^S&(T^b))+P[14]+3275163606&4294967295,M=T+(v<<9&4294967295|v>>>23),v=S+(T^b&(M^T))+P[3]+4107603335&4294967295,S=M+(v<<14&4294967295|v>>>18),v=b+(M^T&(S^M))+P[8]+1163531501&4294967295,b=S+(v<<20&4294967295|v>>>12),v=T+(S^M&(b^S))+P[13]+2850285829&4294967295,T=b+(v<<5&4294967295|v>>>27),v=M+(b^S&(T^b))+P[2]+4243563512&4294967295,M=T+(v<<9&4294967295|v>>>23),v=S+(T^b&(M^T))+P[7]+1735328473&4294967295,S=M+(v<<14&4294967295|v>>>18),v=b+(M^T&(S^M))+P[12]+2368359562&4294967295,b=S+(v<<20&4294967295|v>>>12),v=T+(b^S^M)+P[5]+4294588738&4294967295,T=b+(v<<4&4294967295|v>>>28),v=M+(T^b^S)+P[8]+2272392833&4294967295,M=T+(v<<11&4294967295|v>>>21),v=S+(M^T^b)+P[11]+1839030562&4294967295,S=M+(v<<16&4294967295|v>>>16),v=b+(S^M^T)+P[14]+4259657740&4294967295,b=S+(v<<23&4294967295|v>>>9),v=T+(b^S^M)+P[1]+2763975236&4294967295,T=b+(v<<4&4294967295|v>>>28),v=M+(T^b^S)+P[4]+1272893353&4294967295,M=T+(v<<11&4294967295|v>>>21),v=S+(M^T^b)+P[7]+4139469664&4294967295,S=M+(v<<16&4294967295|v>>>16),v=b+(S^M^T)+P[10]+3200236656&4294967295,b=S+(v<<23&4294967295|v>>>9),v=T+(b^S^M)+P[13]+681279174&4294967295,T=b+(v<<4&4294967295|v>>>28),v=M+(T^b^S)+P[0]+3936430074&4294967295,M=T+(v<<11&4294967295|v>>>21),v=S+(M^T^b)+P[3]+3572445317&4294967295,S=M+(v<<16&4294967295|v>>>16),v=b+(S^M^T)+P[6]+76029189&4294967295,b=S+(v<<23&4294967295|v>>>9),v=T+(b^S^M)+P[9]+3654602809&4294967295,T=b+(v<<4&4294967295|v>>>28),v=M+(T^b^S)+P[12]+3873151461&4294967295,M=T+(v<<11&4294967295|v>>>21),v=S+(M^T^b)+P[15]+530742520&4294967295,S=M+(v<<16&4294967295|v>>>16),v=b+(S^M^T)+P[2]+3299628645&4294967295,b=S+(v<<23&4294967295|v>>>9),v=T+(S^(b|~M))+P[0]+4096336452&4294967295,T=b+(v<<6&4294967295|v>>>26),v=M+(b^(T|~S))+P[7]+1126891415&4294967295,M=T+(v<<10&4294967295|v>>>22),v=S+(T^(M|~b))+P[14]+2878612391&4294967295,S=M+(v<<15&4294967295|v>>>17),v=b+(M^(S|~T))+P[5]+4237533241&4294967295,b=S+(v<<21&4294967295|v>>>11),v=T+(S^(b|~M))+P[12]+1700485571&4294967295,T=b+(v<<6&4294967295|v>>>26),v=M+(b^(T|~S))+P[3]+2399980690&4294967295,M=T+(v<<10&4294967295|v>>>22),v=S+(T^(M|~b))+P[10]+4293915773&4294967295,S=M+(v<<15&4294967295|v>>>17),v=b+(M^(S|~T))+P[1]+2240044497&4294967295,b=S+(v<<21&4294967295|v>>>11),v=T+(S^(b|~M))+P[8]+1873313359&4294967295,T=b+(v<<6&4294967295|v>>>26),v=M+(b^(T|~S))+P[15]+4264355552&4294967295,M=T+(v<<10&4294967295|v>>>22),v=S+(T^(M|~b))+P[6]+2734768916&4294967295,S=M+(v<<15&4294967295|v>>>17),v=b+(M^(S|~T))+P[13]+1309151649&4294967295,b=S+(v<<21&4294967295|v>>>11),v=T+(S^(b|~M))+P[4]+4149444226&4294967295,T=b+(v<<6&4294967295|v>>>26),v=M+(b^(T|~S))+P[11]+3174756917&4294967295,M=T+(v<<10&4294967295|v>>>22),v=S+(T^(M|~b))+P[2]+718787259&4294967295,S=M+(v<<15&4294967295|v>>>17),v=b+(M^(S|~T))+P[9]+3951481745&4294967295,R.g[0]=R.g[0]+T&4294967295,R.g[1]=R.g[1]+(S+(v<<21&4294967295|v>>>11))&4294967295,R.g[2]=R.g[2]+S&4294967295,R.g[3]=R.g[3]+M&4294967295}n.prototype.v=function(R,T){T===void 0&&(T=R.length);let b=T-this.blockSize,P=this.C,S=this.h,M=0;for(;M<T;){if(S==0)for(;M<=b;)s(this,R,M),M+=this.blockSize;if(typeof R=="string"){for(;M<T;)if(P[S++]=R.charCodeAt(M++),S==this.blockSize){s(this,P),S=0;break}}else for(;M<T;)if(P[S++]=R[M++],S==this.blockSize){s(this,P),S=0;break}}this.h=S,this.o+=T},n.prototype.A=function(){var R=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);R[0]=128;for(var T=1;T<R.length-8;++T)R[T]=0;T=this.o*8;for(var b=R.length-8;b<R.length;++b)R[b]=T&255,T/=256;for(this.v(R),R=Array(16),T=0,b=0;b<4;++b)for(let P=0;P<32;P+=8)R[T++]=this.g[b]>>>P&255;return R};function i(R,T){var b=o;return Object.prototype.hasOwnProperty.call(b,R)?b[R]:b[R]=T(R)}function a(R,T){this.h=T;let b=[],P=!0;for(let S=R.length-1;S>=0;S--){let M=R[S]|0;P&&M==T||(b[S]=M,P=!1)}this.g=b}var o={};function c(R){return-128<=R&&R<128?i(R,function(T){return new a([T|0],T<0?-1:0)}):new a([R|0],R<0?-1:0)}function l(R){if(isNaN(R)||!isFinite(R))return d;if(R<0)return x(l(-R));let T=[],b=1;for(let P=0;R>=b;P++)T[P]=R/b|0,b*=4294967296;return new a(T,0)}function h(R,T){if(R.length==0)throw Error("number format error: empty string");if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(R.charAt(0)=="-")return x(h(R.substring(1),T));if(R.indexOf("-")>=0)throw Error('number format error: interior "-" character');let b=l(Math.pow(T,8)),P=d;for(let M=0;M<R.length;M+=8){var S=Math.min(8,R.length-M);let v=parseInt(R.substring(M,M+S),T);S<8?(S=l(Math.pow(T,S)),P=P.j(S).add(l(v))):(P=P.j(b),P=P.add(l(v)))}return P}var d=c(0),g=c(1),I=c(16777216);r=a.prototype,r.m=function(){if(k(this))return-x(this).m();let R=0,T=1;for(let b=0;b<this.g.length;b++){let P=this.i(b);R+=(P>=0?P:4294967296+P)*T,T*=4294967296}return R},r.toString=function(R){if(R=R||10,R<2||36<R)throw Error("radix out of range: "+R);if(p(this))return"0";if(k(this))return"-"+x(this).toString(R);let T=l(Math.pow(R,6));var b=this;let P="";for(;;){let S=de(b,T).g;b=$(b,S.j(T));let M=((b.g.length>0?b.g[0]:b.h)>>>0).toString(R);if(b=S,p(b))return M+P;for(;M.length<6;)M="0"+M;P=M+P}},r.i=function(R){return R<0?0:R<this.g.length?this.g[R]:this.h};function p(R){if(R.h!=0)return!1;for(let T=0;T<R.g.length;T++)if(R.g[T]!=0)return!1;return!0}function k(R){return R.h==-1}r.l=function(R){return R=$(this,R),k(R)?-1:p(R)?0:1};function x(R){let T=R.g.length,b=[];for(let P=0;P<T;P++)b[P]=~R.g[P];return new a(b,~R.h).add(g)}r.abs=function(){return k(this)?x(this):this},r.add=function(R){let T=Math.max(this.g.length,R.g.length),b=[],P=0;for(let S=0;S<=T;S++){let M=P+(this.i(S)&65535)+(R.i(S)&65535),v=(M>>>16)+(this.i(S)>>>16)+(R.i(S)>>>16);P=v>>>16,M&=65535,v&=65535,b[S]=v<<16|M}return new a(b,b[b.length-1]&-2147483648?-1:0)};function $(R,T){return R.add(x(T))}r.j=function(R){if(p(this)||p(R))return d;if(k(this))return k(R)?x(this).j(x(R)):x(x(this).j(R));if(k(R))return x(this.j(x(R)));if(this.l(I)<0&&R.l(I)<0)return l(this.m()*R.m());let T=this.g.length+R.g.length,b=[];for(var P=0;P<2*T;P++)b[P]=0;for(P=0;P<this.g.length;P++)for(let S=0;S<R.g.length;S++){let M=this.i(P)>>>16,v=this.i(P)&65535,Et=R.i(S)>>>16,Mt=R.i(S)&65535;b[2*P+2*S]+=v*Mt,ee(b,2*P+2*S),b[2*P+2*S+1]+=M*Mt,ee(b,2*P+2*S+1),b[2*P+2*S+1]+=v*Et,ee(b,2*P+2*S+1),b[2*P+2*S+2]+=M*Et,ee(b,2*P+2*S+2)}for(R=0;R<T;R++)b[R]=b[2*R+1]<<16|b[2*R];for(R=T;R<2*T;R++)b[R]=0;return new a(b,0)};function ee(R,T){for(;(R[T]&65535)!=R[T];)R[T+1]+=R[T]>>>16,R[T]&=65535,T++}function W(R,T){this.g=R,this.h=T}function de(R,T){if(p(T))throw Error("division by zero");if(p(R))return new W(d,d);if(k(R))return T=de(x(R),T),new W(x(T.g),x(T.h));if(k(T))return T=de(R,x(T)),new W(x(T.g),T.h);if(R.g.length>30){if(k(R)||k(T))throw Error("slowDivide_ only works with positive integers.");for(var b=g,P=T;P.l(R)<=0;)b=pe(b),P=pe(P);var S=ce(b,1),M=ce(P,1);for(P=ce(P,2),b=ce(b,2);!p(P);){var v=M.add(P);v.l(R)<=0&&(S=S.add(b),M=v),P=ce(P,1),b=ce(b,1)}return T=$(R,S.j(T)),new W(S,T)}for(S=d;R.l(T)>=0;){for(b=Math.max(1,Math.floor(R.m()/T.m())),P=Math.ceil(Math.log(b)/Math.LN2),P=P<=48?1:Math.pow(2,P-48),M=l(b),v=M.j(T);k(v)||v.l(R)>0;)b-=P,M=l(b),v=M.j(T);p(M)&&(M=g),S=S.add(M),R=$(R,v)}return new W(S,R)}r.B=function(R){return de(this,R).h},r.and=function(R){let T=Math.max(this.g.length,R.g.length),b=[];for(let P=0;P<T;P++)b[P]=this.i(P)&R.i(P);return new a(b,this.h&R.h)},r.or=function(R){let T=Math.max(this.g.length,R.g.length),b=[];for(let P=0;P<T;P++)b[P]=this.i(P)|R.i(P);return new a(b,this.h|R.h)},r.xor=function(R){let T=Math.max(this.g.length,R.g.length),b=[];for(let P=0;P<T;P++)b[P]=this.i(P)^R.i(P);return new a(b,this.h^R.h)};function pe(R){let T=R.g.length+1,b=[];for(let P=0;P<T;P++)b[P]=R.i(P)<<1|R.i(P-1)>>>31;return new a(b,R.h)}function ce(R,T){let b=T>>5;T%=32;let P=R.g.length-b,S=[];for(let M=0;M<P;M++)S[M]=T>0?R.i(M+b)>>>T|R.i(M+b+1)<<32-T:R.i(M+b);return new a(S,R.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,qd=X_.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,Yn=X_.Integer=a}).apply(typeof Y_<"u"?Y_:typeof self<"u"?self:typeof window<"u"?window:{});function ht(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var ul=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Xn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Kd,Ev,Zi,$d,Ko,cl,Jd,zd,Wd;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof ul=="object"&&ul];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var C=0;C<u.length-1;C++){var L=u[C];if(!(L in f))break e;f=f[L]}u=u[u.length-1],C=f[u],B=B(C),B!=C&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],C;for(C in B)Object.prototype.hasOwnProperty.call(B,C)&&f.push([C,B[C]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var C=f.slice();return C.push.apply(C,arguments),u.apply(this,C)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(C,L,G){for(var re=Array(arguments.length-2),be=2;be<arguments.length;be++)re[be-2]=arguments[be];return B.prototype[L].apply(C,re)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function I(u){let B=u.length;if(B>0){let f=Array(B);for(let C=0;C<B;C++)f[C]=u[C];return f}return[]}function p(u,B){for(let C=1;C<arguments.length;C++){let L=arguments[C];var f=typeof L;if(f=f!="object"?f:L?Array.isArray(L)?"array":f:"null",f=="array"||f=="object"&&typeof L.length=="number"){f=u.length||0;let G=L.length||0;u.length=f+G;for(let re=0;re<G;re++)u[f+re]=L[re]}else u.push(L)}}class k{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function x(u){a.setTimeout(()=>{throw u},0)}function $(){var u=R;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class ee{constructor(){this.h=this.g=null}add(B,f){let C=W.get();C.set(B,f),this.h?this.h.next=C:this.g=C,this.h=C}}var W=new k(()=>new de,u=>u.reset());class de{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let pe,ce=!1,R=new ee,T=()=>{let u=Promise.resolve(void 0);pe=()=>{u.then(b)}};function b(){for(var u;u=$();){try{u.h.call(u.g)}catch(f){x(f)}var B=W;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}ce=!1}function P(){this.u=this.u,this.C=this.C}P.prototype.u=!1,P.prototype.dispose=function(){this.u||(this.u=!0,this.N())},P.prototype[Symbol.dispose]=function(){this.dispose()},P.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function S(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}S.prototype.h=function(){this.defaultPrevented=!0};var M=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function v(u){return/^[\s\xa0]*$/.test(u)}function Et(u,B){S.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(Et,S),Et.prototype.init=function(u,B){let f=this.type=u.type,C=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&Et.Z.h.call(this)},Et.prototype.h=function(){Et.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Mt="closure_listenable_"+(Math.random()*1e6|0),oc=0;function hs(u,B,f,C,L){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!C,this.ha=L,this.key=++oc,this.da=this.fa=!1}function Bs(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function fr(u,B,f){for(let C in u)B.call(f,u[C],C,u)}function uc(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function ds(u){let B={};for(let f in u)B[f]=u[f];return B}let qn="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ni(u,B){let f,C;for(let L=1;L<arguments.length;L++){C=arguments[L];for(f in C)u[f]=C[f];for(let G=0;G<qn.length;G++)f=qn[G],Object.prototype.hasOwnProperty.call(C,f)&&(u[f]=C[f])}}function ki(u){this.src=u,this.g={},this.h=0}ki.prototype.add=function(u,B,f,C,L){let G=u.toString();u=this.g[G],u||(u=this.g[G]=[],this.h++);let re=Kn(u,B,C,L);return re>-1?(B=u[re],f||(B.fa=!1)):(B=new hs(B,this.src,G,!!C,L),B.fa=f,u.push(B)),B};function pr(u,B){let f=B.type;if(f in u.g){var C=u.g[f],L=Array.prototype.indexOf.call(C,B,void 0),G;(G=L>=0)&&Array.prototype.splice.call(C,L,1),G&&(Bs(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function Kn(u,B,f,C){for(let L=0;L<u.length;++L){let G=u[L];if(!G.da&&G.listener==B&&G.capture==!!f&&G.ha==C)return L}return-1}var Oi="closure_lm_"+(Math.random()*1e6|0),$n={};function xi(u,B,f,C,L){if(Array.isArray(B)){for(let G=0;G<B.length;G++)xi(u,B[G],f,C,L);return null}return f=cc(f),u&&u[Mt]?u.J(B,f,o(C)?!!C.capture:!1,L):IB(u,B,f,!1,C,L)}function IB(u,B,f,C,L,G){if(!B)throw Error("Invalid event type");let re=o(L)?!!L.capture:!!L,be=Li(u);if(be||(u[Oi]=be=new ki(u)),f=be.add(B,f,C,re,G),f.proxy)return f;if(C=Dn(),f.proxy=C,C.src=u,C.listener=f,u.addEventListener)M||(L=re),L===void 0&&(L=!1),u.addEventListener(B.toString(),C,L);else if(u.attachEvent)u.attachEvent(gr(B.toString()),C);else if(u.addListener&&u.removeListener)u.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Dn(){function u(f){return B.call(u.src,u.listener,f)}let B=DB;return u}function Jt(u,B,f,C,L){if(Array.isArray(B))for(var G=0;G<B.length;G++)Jt(u,B[G],f,C,L);else C=o(C)?!!C.capture:!!C,f=cc(f),u&&u[Mt]?(u=u.i,G=String(B).toString(),G in u.g&&(B=u.g[G],f=Kn(B,f,C,L),f>-1&&(Bs(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[G],u.h--)))):u&&(u=Li(u))&&(B=u.g[B.toString()],u=-1,B&&(u=Kn(B,f,C,L)),(f=u>-1?B[u]:null)&&Vt(f))}function Vt(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[Mt])pr(B.i,u);else{var f=u.type,C=u.proxy;B.removeEventListener?B.removeEventListener(f,C,u.capture):B.detachEvent?B.detachEvent(gr(f),C):B.addListener&&B.removeListener&&B.removeListener(C),(f=Li(B))?(pr(f,u),f.h==0&&(f.src=null,B[Oi]=null)):Bs(u)}}}function gr(u){return u in $n?$n[u]:$n[u]="on"+u}function DB(u,B){if(u.da)u=!0;else{B=new Et(B,this);let f=u.listener,C=u.ha||u.src;u.fa&&Vt(u),u=f.call(C,B)}return u}function Li(u){return u=u[Oi],u instanceof ki?u:null}var uo="__closure_events_fn_"+(Math.random()*1e9>>>0);function cc(u){return typeof u=="function"?u:(u[uo]||(u[uo]=function(B){return u.handleEvent(B)}),u[uo])}function $e(){P.call(this),this.i=new ki(this),this.M=this,this.G=null}d($e,P),$e.prototype[Mt]=!0,$e.prototype.removeEventListener=function(u,B,f,C){Jt(this,u,B,f,C)};function _t(u,B){var f,C=u.G;if(C)for(f=[];C;C=C.G)f.push(C);if(u=u.M,C=B.type||B,typeof B=="string")B=new S(B,u);else if(B instanceof S)B.target=B.target||u;else{var L=B;B=new S(C,u),Ni(B,L)}L=!0;let G,re;if(f)for(re=f.length-1;re>=0;re--)G=B.g=f[re],L=fs(G,C,!0,B)&&L;if(G=B.g=u,L=fs(G,C,!0,B)&&L,L=fs(G,C,!1,B)&&L,f)for(re=0;re<f.length;re++)G=B.g=f[re],L=fs(G,C,!1,B)&&L}$e.prototype.N=function(){if($e.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let C=0;C<f.length;C++)Bs(f[C]);delete u.g[B],u.h--}}this.G=null},$e.prototype.J=function(u,B,f,C){return this.i.add(String(u),B,!1,f,C)},$e.prototype.K=function(u,B,f,C){return this.i.add(String(u),B,!0,f,C)};function fs(u,B,f,C){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let L=!0;for(let G=0;G<B.length;++G){let re=B[G];if(re&&!re.da&&re.capture==f){let be=re.listener,it=re.ha||re.src;re.fa&&pr(u.i,re),L=be.call(it,C)!==!1&&L}}return L&&!C.defaultPrevented}function lc(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function Fi(u){u.g=lc(()=>{u.g=null,u.i&&(u.i=!1,Fi(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class ps extends P{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:Fi(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Gt(u){P.call(this),this.h=u,this.g={}}d(Gt,P);var zt=[];function De(u){fr(u.g,function(B,f){this.g.hasOwnProperty(f)&&Vt(B)},u),u.g={}}Gt.prototype.N=function(){Gt.Z.N.call(this),De(this)},Gt.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var co=a.JSON.stringify,Wt=a.JSON.parse,me=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function Mi(){}function bt(){}var mr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Vi(){S.call(this,"d")}d(Vi,S);function Gi(){S.call(this,"c")}d(Gi,S);var Tn={},Ui=null;function gs(){return Ui=Ui||new $e}Tn.Ia="serverreachability";function hc(u){S.call(this,Tn.Ia,u)}d(hc,S);function ms(u){let B=gs();_t(B,new hc(B))}Tn.STAT_EVENT="statevent";function m(u,B){S.call(this,Tn.STAT_EVENT,u),this.stat=B}d(m,S);function y(u){let B=gs();_t(B,new m(B,u))}Tn.Ja="timingevent";function A(u,B){S.call(this,Tn.Ja,u),this.size=B}d(A,S);function _(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function E(){this.g=!0}E.prototype.ua=function(){this.g=!1};function H(u,B,f,C,L,G){u.info(function(){if(u.g)if(G){var re="",be=G.split("&");for(let Ue=0;Ue<be.length;Ue++){var it=be[Ue].split("=");if(it.length>1){let ct=it[0];it=it[1];let An=ct.split("_");re=An.length>=2&&An[1]=="type"?re+(ct+"="+it+"&"):re+(ct+"=redacted&")}}}else re=null;else re=G;return"XMLHTTP REQ ("+C+") [attempt "+L+"]: "+B+`
`+f+`
`+re})}function Y(u,B,f,C,L,G,re){u.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+L+"]: "+B+`
`+f+`
`+G+" "+re})}function Ee(u,B,f,C){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+X(u,f)+(C?" "+C:"")})}function oe(u,B){u.info(function(){return"TIMEOUT: "+B})}E.prototype.info=function(){};function X(u,B){if(!u.g)return B;if(!B)return null;try{let G=JSON.parse(B);if(G){for(u=0;u<G.length;u++)if(Array.isArray(G[u])){var f=G[u];if(!(f.length<2)){var C=f[1];if(Array.isArray(C)&&!(C.length<1)){var L=C[0];if(L!="noop"&&L!="stop"&&L!="close")for(let re=1;re<C.length;re++)C[re]=""}}}}return co(G)}catch{return B}}var ye={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},we={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Me;function TB(){}d(TB,Mi),TB.prototype.g=function(){return new XMLHttpRequest},Me=new TB;function lo(u){return encodeURIComponent(String(u))}function VT(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function Cr(u,B,f,C){this.j=u,this.i=B,this.l=f,this.S=C||1,this.V=new Gt(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new NC}function NC(){this.i=null,this.g="",this.h=!1}var kC={},bB={};function AB(u,B,f){u.M=1,u.A=dc(bn(B)),u.u=f,u.R=!0,OC(u,null)}function OC(u,B){u.F=Date.now(),Bc(u),u.B=bn(u.A);var f=u.B,C=u.S;Array.isArray(C)||(C=[String(C)]),JC(f.i,"t",C),u.C=0,f=u.j.L,u.h=new NC,u.g=hE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new ps(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,C=u.ba;var L="readystatechange";Array.isArray(L)||(L&&(zt[0]=L.toString()),L=zt);for(let G=0;G<L.length;G++){let re=xi(f,L[G],C||B.handleEvent,!1,B.h||B);if(!re)break;B.g[re.key]=re}B=u.J?ds(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),ms(),H(u.i,u.v,u.B,u.l,u.S,u.u)}Cr.prototype.ba=function(u){u=u.target;let B=this.O;B&&yr(u)==3?B.j():this.Y(u)},Cr.prototype.Y=function(u){try{if(u==this.g)e:{let be=yr(this.g),it=this.g.ya(),Ue=this.g.ca();if(!(be<3)&&(be!=3||this.g&&(this.h.h||this.g.la()||eE(this.g)))){this.K||be!=4||it==7||(it==8||Ue<=0?ms(3):ms(2)),vB(this);var B=this.g.ca();this.X=B;var f=GT(this);if(this.o=B==200,Y(this.i,this.v,this.B,this.l,this.S,be,B),this.o){if(this.U&&!this.L){t:{if(this.g){var C,L=this.g;if((C=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!v(C)){var G=C;break t}}G=null}if(u=G)Ee(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,SB(this,u);else{this.o=!1,this.m=3,y(12),Cs(this),ho(this);break e}}if(this.R){u=!0;let ct;for(;!this.K&&this.C<f.length;)if(ct=UT(this,f),ct==bB){be==4&&(this.m=4,y(14),u=!1),Ee(this.i,this.l,null,"[Incomplete Response]");break}else if(ct==kC){this.m=4,y(15),Ee(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else Ee(this.i,this.l,ct,null),SB(this,ct);if(xC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),be!=4||f.length!=0||this.h.h||(this.m=1,y(16),u=!1),this.o=this.o&&u,!u)Ee(this.i,this.l,f,"[Invalid Chunked Response]"),Cs(this),ho(this);else if(f.length>0&&!this.W){this.W=!0;var re=this.j;re.g==this&&re.aa&&!re.P&&(re.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),LB(re),re.P=!0,y(11))}}else Ee(this.i,this.l,f,null),SB(this,f);be==4&&Cs(this),this.o&&!this.K&&(be==4?oE(this.j,this):(this.o=!1,Bc(this)))}else tb(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,y(12)):(this.m=0,y(13)),Cs(this),ho(this)}}}catch{}};function GT(u){if(!xC(u))return u.g.la();let B=eE(u.g);if(B==="")return"";let f="",C=B.length,L=yr(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Cs(u),ho(u),"";u.h.i=new a.TextDecoder}for(let G=0;G<C;G++)u.h.h=!0,f+=u.h.i.decode(B[G],{stream:!(L&&G==C-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function xC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function UT(u,B){var f=u.C,C=B.indexOf(`
`,f);return C==-1?bB:(f=Number(B.substring(f,C)),isNaN(f)?kC:(C+=1,C+f>B.length?bB:(B=B.slice(C,C+f),u.C=C+f,B)))}Cr.prototype.cancel=function(){this.K=!0,Cs(this)};function Bc(u){u.T=Date.now()+u.H,LC(u,u.H)}function LC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=_(l(u.aa,u),B)}function vB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}Cr.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(oe(this.i,this.B),this.M!=2&&(ms(),y(17)),Cs(this),this.m=2,ho(this)):LC(this,this.T-u)};function ho(u){u.j.I==0||u.K||oE(u.j,u)}function Cs(u){vB(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,De(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function SB(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||RB(f.h,u))){if(!u.L&&RB(f.h,u)&&f.I==3){try{var C=f.Ba.g.parse(B)}catch{C=null}if(Array.isArray(C)&&C.length==3){var L=C;if(L[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Ec(f),mc(f);else break e;xB(f),y(18)}}else f.xa=L[1],0<f.xa-f.K&&L[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=_(l(f.Va,f),6e3));VC(f.h)<=1&&f.ta&&(f.ta=void 0)}else _s(f,11)}else if((u.L||f.g==u)&&Ec(f),!v(B))for(L=f.Ba.g.parse(B),B=0;B<L.length;B++){let Ue=L[B],ct=Ue[0];if(!(ct<=f.K))if(f.K=ct,Ue=Ue[1],f.I==2)if(Ue[0]=="c"){f.M=Ue[1],f.ba=Ue[2];let An=Ue[3];An!=null&&(f.ka=An,f.j.info("VER="+f.ka));let ys=Ue[4];ys!=null&&(f.za=ys,f.j.info("SVER="+f.za));let wr=Ue[5];wr!=null&&typeof wr=="number"&&wr>0&&(C=1.5*wr,f.O=C,f.j.info("backChannelRequestTimeoutMs_="+C)),C=f;let Ir=u.g;if(Ir){let yc=Ir.g?Ir.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(yc){var G=C.h;G.g||yc.indexOf("spdy")==-1&&yc.indexOf("quic")==-1&&yc.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(PB(G,G.h),G.h=null))}if(C.G){let FB=Ir.g?Ir.g.getResponseHeader("X-HTTP-Session-Id"):null;FB&&(C.wa=FB,Ke(C.J,C.G,FB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),C=f;var re=u;if(C.na=lE(C,C.L?C.ba:null,C.W),re.L){GC(C.h,re);var be=re,it=C.O;it&&(be.H=it),be.D&&(vB(be),Bc(be)),C.g=re}else iE(C);f.i.length>0&&Cc(f)}else Ue[0]!="stop"&&Ue[0]!="close"||_s(f,7);else f.I==3&&(Ue[0]=="stop"||Ue[0]=="close"?Ue[0]=="stop"?_s(f,7):OB(f):Ue[0]!="noop"&&f.l&&f.l.qa(Ue),f.A=0)}}ms(4)}catch{}}var HT=class{constructor(u,B){this.g=u,this.map=B}};function FC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function MC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function VC(u){return u.h?1:u.g?u.g.size:0}function RB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function PB(u,B){u.g?u.g.add(B):u.h=B}function GC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}FC.prototype.cancel=function(){if(this.i=UC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function UC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return I(u.i)}var HC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function jT(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let C=u[f].indexOf("="),L,G=null;C>=0?(L=u[f].substring(0,C),G=u[f].substring(C+1)):L=u[f],B(L,G?decodeURIComponent(G.replace(/\+/g," ")):"")}}}function Er(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof Er?(this.l=u.l,Bo(this,u.j),this.o=u.o,this.g=u.g,fo(this,u.u),this.h=u.h,NB(this,zC(u.i)),this.m=u.m):u&&(B=String(u).match(HC))?(this.l=!1,Bo(this,B[1]||"",!0),this.o=po(B[2]||""),this.g=po(B[3]||"",!0),fo(this,B[4]),this.h=po(B[5]||"",!0),NB(this,B[6]||"",!0),this.m=po(B[7]||"")):(this.l=!1,this.i=new mo(null,this.l))}Er.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(go(B,jC,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(go(B,jC,!0),"@"),u.push(lo(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(go(f,f.charAt(0)=="/"?$T:KT,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",go(f,zT)),u.join("")},Er.prototype.resolve=function(u){let B=bn(this),f=!!u.j;f?Bo(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var C=u.h;if(f)fo(B,u.u);else if(f=!!u.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var L=B.h.lastIndexOf("/");L!=-1&&(C=B.h.slice(0,L+1)+C)}if(L=C,L==".."||L==".")C="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){C=L.lastIndexOf("/",0)==0,L=L.split("/");let G=[];for(let re=0;re<L.length;){let be=L[re++];be=="."?C&&re==L.length&&G.push(""):be==".."?((G.length>1||G.length==1&&G[0]!="")&&G.pop(),C&&re==L.length&&G.push("")):(G.push(be),C=!0)}C=G.join("/")}else C=L}return f?B.h=C:f=u.i.toString()!=="",f?NB(B,zC(u.i)):f=!!u.m,f&&(B.m=u.m),B};function bn(u){return new Er(u)}function Bo(u,B,f){u.j=f?po(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function fo(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function NB(u,B,f){B instanceof mo?(u.i=B,WT(u.i,u.l)):(f||(B=go(B,JT)),u.i=new mo(B,u.l))}function Ke(u,B,f){u.i.set(B,f)}function dc(u){return Ke(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function po(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function go(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,qT),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function qT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var jC=/[#\/\?@]/g,KT=/[#\?:]/g,$T=/[#\?]/g,JT=/[#\?@]/g,zT=/#/g;function mo(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function Es(u){u.g||(u.g=new Map,u.h=0,u.i&&jT(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=mo.prototype,r.add=function(u,B){Es(this),this.i=null,u=Hi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function qC(u,B){Es(u),B=Hi(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function KC(u,B){return Es(u),B=Hi(u,B),u.g.has(B)}r.forEach=function(u,B){Es(this),this.g.forEach(function(f,C){f.forEach(function(L){u.call(B,L,C,this)},this)},this)};function $C(u,B){Es(u);let f=[];if(typeof B=="string")KC(u,B)&&(f=f.concat(u.g.get(Hi(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return Es(this),this.i=null,u=Hi(this,u),KC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=$C(this,u),u.length>0?String(u[0]):B):B};function JC(u,B,f){qC(u,B),f.length>0&&(u.i=null,u.g.set(Hi(u,B),I(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let C=0;C<B.length;C++){var f=B[C];let L=lo(f);f=$C(this,f);for(let G=0;G<f.length;G++){let re=L;f[G]!==""&&(re+="="+lo(f[G])),u.push(re)}}return this.i=u.join("&")};function zC(u){let B=new mo;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Hi(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function WT(u,B){B&&!u.j&&(Es(u),u.i=null,u.g.forEach(function(f,C){let L=C.toLowerCase();C!=L&&(qC(this,C),JC(this,L,f))},u)),u.j=B}function QT(u,B){let f=new E;if(a.Image){let C=new Image;C.onload=h(_r,f,"TestLoadImage: loaded",!0,B,C),C.onerror=h(_r,f,"TestLoadImage: error",!1,B,C),C.onabort=h(_r,f,"TestLoadImage: abort",!1,B,C),C.ontimeout=h(_r,f,"TestLoadImage: timeout",!1,B,C),a.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=u}else B(!1)}function YT(u,B){let f=new E,C=new AbortController,L=setTimeout(()=>{C.abort(),_r(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:C.signal}).then(G=>{clearTimeout(L),G.ok?_r(f,"TestPingServer: ok",!0,B):_r(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(L),_r(f,"TestPingServer: error",!1,B)})}function _r(u,B,f,C,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),C(f)}catch{}}function XT(){this.g=new me}function fc(u){this.i=u.Sb||null,this.h=u.ab||!1}d(fc,Mi),fc.prototype.g=function(){return new pc(this.i,this.h)};function pc(u,B){$e.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(pc,$e),r=pc.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,Eo(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Co(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Eo(this)),this.g&&(this.readyState=3,Eo(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;WC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function WC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?Co(this):Eo(this),this.readyState==3&&WC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,Co(this))},r.Na=function(u){this.g&&(this.response=u,Co(this))},r.ga=function(){this.g&&Co(this)};function Co(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Eo(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function Eo(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(pc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function QC(u){let B="";return fr(u,function(f,C){B+=C,B+=":",B+=f,B+=`\r
`}),B}function kB(u,B,f){e:{for(C in f){var C=!1;break e}C=!0}C||(f=QC(f),typeof u=="string"?f!=null&&lo(f):Ke(u,B,f))}function ze(u){$e.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(ze,$e);var ZT=/^https?$/i,eb=["POST","PUT"];r=ze.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Me.g(),this.g.onreadystatechange=g(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(G){YC(this,G);return}if(u=f||"",f=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var L in C)f.set(L,C[L]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(let G of C.keys())f.set(G,C.get(G));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(f.keys()).find(G=>G.toLowerCase()=="content-type"),L=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(eb,B,void 0)>=0)||C||L||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[G,re]of f)this.g.setRequestHeader(G,re);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(G){YC(this,G)}};function YC(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,XC(u),gc(u)}function XC(u){u.A||(u.A=!0,_t(u,"complete"),_t(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,_t(this,"complete"),_t(this,"abort"),gc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),gc(this,!0)),ze.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?ZC(this):this.Xa())},r.Xa=function(){ZC(this)};function ZC(u){if(u.h&&typeof i<"u"){if(u.v&&yr(u)==4)setTimeout(u.Ca.bind(u),0);else if(_t(u,"readystatechange"),yr(u)==4){u.h=!1;try{let G=u.ca();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var C;if(C=G===0){let re=String(u.D).match(HC)[1]||null;!re&&a.self&&a.self.location&&(re=a.self.location.protocol.slice(0,-1)),C=!ZT.test(re?re.toLowerCase():"")}f=C}if(f)_t(u,"complete"),_t(u,"success");else{u.o=6;try{var L=yr(u)>2?u.g.statusText:""}catch{L=""}u.l=L+" ["+u.ca()+"]",XC(u)}}finally{gc(u)}}}}function gc(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||_t(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function yr(u){return u.g?u.g.readyState:0}r.ca=function(){try{return yr(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),Wt(B)}};function eE(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function tb(u){let B={};u=(u.g&&yr(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<u.length;C++){if(v(u[C]))continue;var f=VT(u[C]);let L=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let G=B[L]||[];B[L]=G,G.push(f)}uc(B,function(C){return C.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function _o(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function tE(u){this.za=0,this.i=[],this.j=new E,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=_o("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=_o("baseRetryDelayMs",5e3,u),this.Za=_o("retryDelaySeedMs",1e4,u),this.Ta=_o("forwardChannelMaxRetries",2,u),this.va=_o("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new FC(u&&u.concurrentRequestLimit),this.Ba=new XT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=tE.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,C){y(0),this.W=u,this.H=B||{},f&&C!==void 0&&(this.H.OSID=f,this.H.OAID=C),this.F=this.X,this.J=lE(this,null,this.W),Cc(this)};function OB(u){if(nE(u),u.I==3){var B=u.V++,f=bn(u.J);if(Ke(f,"SID",u.M),Ke(f,"RID",B),Ke(f,"TYPE","terminate"),yo(u,f),B=new Cr(u,u.j,B),B.M=2,B.A=dc(bn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=hE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),Bc(B)}cE(u)}function mc(u){u.g&&(LB(u),u.g.cancel(),u.g=null)}function nE(u){mc(u),u.v&&(a.clearTimeout(u.v),u.v=null),Ec(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function Cc(u){if(!MC(u.h)&&!u.m){u.m=!0;var B=u.Ea;pe||T(),ce||(pe(),ce=!0),R.add(B,u),u.D=0}}function nb(u,B){return VC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=_(l(u.Ea,u,B),uE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let L=new Cr(this,this.j,u),G=this.o;if(this.U&&(G?(G=ds(G),Ni(G,this.U)):G=this.U),this.u!==null||this.R||(L.J=G,G=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var C=this.i[f];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(B+=C,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=sE(this,L,B),f=bn(this.J),Ke(f,"RID",u),Ke(f,"CVER",22),this.G&&Ke(f,"X-HTTP-Session-Id",this.G),yo(this,f),G&&(this.R?B="headers="+lo(QC(G))+"&"+B:this.u&&kB(f,this.u,G)),PB(this.h,L),this.Ra&&Ke(f,"TYPE","init"),this.S?(Ke(f,"$req",B),Ke(f,"SID","null"),L.U=!0,AB(L,f,null)):AB(L,f,B),this.I=2}}else this.I==3&&(u?rE(this,u):this.i.length==0||MC(this.h)||rE(this))};function rE(u,B){var f;B?f=B.l:f=u.V++;let C=bn(u.J);Ke(C,"SID",u.M),Ke(C,"RID",f),Ke(C,"AID",u.K),yo(u,C),u.u&&u.o&&kB(C,u.u,u.o),f=new Cr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=sE(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),PB(u.h,f),AB(f,C,B)}function yo(u,B){u.H&&fr(u.H,function(f,C){Ke(B,C,f)}),u.l&&fr({},function(f,C){Ke(B,C,f)})}function sE(u,B,f){f=Math.min(u.i.length,f);let C=u.l?l(u.l.Ka,u.l,u):null;e:{var L=u.i;let be=-1;for(;;){let it=["count="+f];be==-1?f>0?(be=L[0].g,it.push("ofs="+be)):be=0:it.push("ofs="+be);let Ue=!0;for(let ct=0;ct<f;ct++){var G=L[ct].g;let An=L[ct].map;if(G-=be,G<0)be=Math.max(0,L[ct].g-100),Ue=!1;else try{G="req"+G+"_"||"";try{var re=An instanceof Map?An:Object.entries(An);for(let[ys,wr]of re){let Ir=wr;o(wr)&&(Ir=co(wr)),it.push(G+ys+"="+encodeURIComponent(Ir))}}catch(ys){throw it.push(G+"type="+encodeURIComponent("_badmap")),ys}}catch{C&&C(An)}}if(Ue){re=it.join("&");break e}}re=void 0}return u=u.i.splice(0,f),B.G=u,re}function iE(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;pe||T(),ce||(pe(),ce=!0),R.add(B,u),u.A=0}}function xB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=_(l(u.Da,u),uE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,aE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=_(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,y(10),mc(this),aE(this))};function LB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function aE(u){u.g=new Cr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=bn(u.na);Ke(B,"RID","rpc"),Ke(B,"SID",u.M),Ke(B,"AID",u.K),Ke(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&Ke(B,"TO",u.ia),Ke(B,"TYPE","xmlhttp"),yo(u,B),u.u&&u.o&&kB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=dc(bn(B)),f.u=null,f.R=!0,OC(f,u)}r.Va=function(){this.C!=null&&(this.C=null,mc(this),xB(this),y(19))};function Ec(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function oE(u,B){var f=null;if(u.g==B){Ec(u),LB(u),u.g=null;var C=2}else if(RB(u.h,B))f=B.G,GC(u.h,B),C=1;else return;if(u.I!=0){if(B.o)if(C==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var L=u.D;C=gs(),_t(C,new A(C,f)),Cc(u)}else iE(u);else if(L=B.m,L==3||L==0&&B.X>0||!(C==1&&nb(u,B)||C==2&&xB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),L){case 1:_s(u,5);break;case 4:_s(u,10);break;case 3:_s(u,6);break;default:_s(u,2)}}}function uE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function _s(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),C=u.Ua;let L=!C;C=new Er(C||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Bo(C,"https"),dc(C),L?QT(C.toString(),f):YT(C.toString(),f)}else y(2);u.I=0,u.l&&u.l.pa(B),cE(u),nE(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),y(2)):(this.j.info("Failed to ping google.com"),y(1))};function cE(u){if(u.I=0,u.ja=[],u.l){let B=UC(u.h);(B.length!=0||u.i.length!=0)&&(p(u.ja,B),p(u.ja,u.i),u.h.i.length=0,I(u.i),u.i.length=0),u.l.oa()}}function lE(u,B,f){var C=f instanceof Er?bn(f):new Er(f);if(C.g!="")B&&(C.g=B+"."+C.g),fo(C,C.u);else{var L=a.location;C=L.protocol,B=B?B+"."+L.hostname:L.hostname,L=+L.port;let G=new Er(null);C&&Bo(G,C),B&&(G.g=B),L&&fo(G,L),f&&(G.h=f),C=G}return f=u.G,B=u.wa,f&&B&&Ke(C,f,B),Ke(C,"VER",u.ka),yo(u,C),C}function hE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new ze(new fc({ab:f})):new ze(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function BE(){}r=BE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function _c(){}_c.prototype.g=function(u,B){return new Qt(u,B)};function Qt(u,B){$e.call(this),this.g=new tE(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!v(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!v(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new ji(this)}d(Qt,$e),Qt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Qt.prototype.close=function(){OB(this.g)},Qt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=co(u),u=f);B.i.push(new HT(B.Ya++,u)),B.I==3&&Cc(B)},Qt.prototype.N=function(){this.g.l=null,delete this.j,OB(this.g),delete this.g,Qt.Z.N.call(this)};function dE(u){Vi.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(dE,Vi);function fE(){Gi.call(this),this.status=1}d(fE,Gi);function ji(u){this.g=u}d(ji,BE),ji.prototype.ra=function(){_t(this.g,"a")},ji.prototype.qa=function(u){_t(this.g,new dE(u))},ji.prototype.pa=function(u){_t(this.g,new fE)},ji.prototype.oa=function(){_t(this.g,"b")},_c.prototype.createWebChannel=_c.prototype.g,Qt.prototype.send=Qt.prototype.o,Qt.prototype.open=Qt.prototype.m,Qt.prototype.close=Qt.prototype.close,Wd=Xn.createWebChannelTransport=function(){return new _c},zd=Xn.getStatEventTarget=function(){return gs()},Jd=Xn.Event=Tn,cl=Xn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ye.NO_ERROR=0,ye.TIMEOUT=8,ye.HTTP_ERROR=6,Ko=Xn.ErrorCode=ye,we.COMPLETE="complete",$d=Xn.EventType=we,bt.EventType=mr,mr.OPEN="a",mr.CLOSE="b",mr.ERROR="c",mr.MESSAGE="d",$e.prototype.listen=$e.prototype.J,Zi=Xn.WebChannel=bt,Ev=Xn.FetchXmlHttpFactory=fc,ze.prototype.listenOnce=ze.prototype.K,ze.prototype.getLastError=ze.prototype.Ha,ze.prototype.getLastErrorCode=ze.prototype.ya,ze.prototype.getStatus=ze.prototype.ca,ze.prototype.getResponseJson=ze.prototype.La,ze.prototype.getResponseText=ze.prototype.la,ze.prototype.send=ze.prototype.ea,ze.prototype.setWithCredentials=ze.prototype.Fa,Kd=Xn.XhrIo=ze}).apply(typeof ul<"u"?ul:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var q=class Os{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Os.CLASS_NL|Os.DOT_NL;static PERL=Os.CLASS_NL|Os.ONE_LINE|Os.PERL_X|Os.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},yt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Wo=128,tf=new Int32Array(Wo),nf=new Int32Array(Wo),ll=65535;for(let r=0;r<Wo;r++)r>=97&&r<=122?tf[r]=r-32:tf[r]=r,r>=65&&r<=90?nf[r]=r+32:nf[r]=r;var K=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Wo)return tf[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>ll?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>ll?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Wo)return nf[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>ll?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>ll?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},w=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},_v="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Ry=new Uint8Array(256);for(let r=0;r<64;r++)Ry[_v.charCodeAt(r)]=r;var Py=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Ry[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},D=(r,e)=>{let t=Py(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},yv=r=>{let e=Py(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},hl=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Ot=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=yv("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new w(D("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new hl({C:()=>new w(D("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new w(D("AfgDgB",!0)),Cf:()=>new w(D("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new w(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new w(D("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new w(D("gg2B--B",!0)),L:()=>new w(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new w(D("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new w(D("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new w(D("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new w(D("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new w(D("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new w(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new w(D("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new w(D("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new w(D("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new w(D("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new w(D("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new w(D("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new w(D("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new w(D("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new w(D("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new w(D("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new w(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new w(D("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new w(D("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new w(D("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new w(D("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new w(D("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new w(D("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new w(D("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new w(D("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new w(D("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new w(D("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new w(D("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new w(D("ohIA",!0)),Zp:()=>new w(D("phIA",!0)),Zs:()=>new w(D("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new w(D("wBJIFbF",!0)),Alphabetic:()=>new w(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new w(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new w(D("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new w(D("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new w(D("7-8DE",!0)),Emoji_Modifier_Base:()=>new w(D("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new w(D("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new w(D("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new w(D("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new w(D("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new w(D("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new w(D("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new w(D("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new w(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new w(D("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new hl({Adlam:()=>new w(D("go6DrCFJFB",!0)),Ahom:()=>new w(D("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new w(D("ggxCmS",!0)),Arabic:()=>new w(D("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new w(D("xpBlBDxBDCks9BE",!0)),Avestan:()=>new w(D("g4iC1BEG",!0)),Balinese:()=>new w(D("g4GsCCxB",!0)),Bamum:()=>new w(D("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new w(D("w26CdDF",!0)),Batak:()=>new w(D("g+GzBJD",!0)),Bengali:()=>new w(D("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new w(D("g17CYDY",!0)),Bhaiksuki:()=>new w(D("ggnCICsBCNLc",!0)),Bopomofo:()=>new w(D("qXB6wLqBxDf",!0)),Brahmi:()=>new w(D("ggkCtCFjBKA",!0)),Braille:()=>new w(D("ggK-H",!0)),Buginese:()=>new w(D("gwGbDB",!0)),Buhid:()=>new w(D("g6FT",!0)),Canadian_Aboriginal:()=>new w(D("ggF-TxRlC7tgCP",!0)),Carian:()=>new w(D("g1gCwB",!0)),Caucasian_Albanian:()=>new w(D("wphCzBMA",!0)),Chakma:()=>new w(D("gokC0BCR",!0)),Cham:()=>new w(D("gwqB2BKNDJDD",!0)),Cherokee:()=>new w(D("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new w(D("w9jCb",!0)),Common:()=>new w(D("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new w(D("ifNxkKzDGG",!0)),Cuneiform:()=>new w(D("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new w(D("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new w(D("w8rCiD",!0)),Cyrillic:()=>new w(D("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new w(D("gghCvC",!0)),Devanagari:()=>new w(D("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new w(D("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new w(D("ggmC7B",!0)),Duployan:()=>new w(D("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new w(D("ggsC1iBL68D",!0)),Elbasan:()=>new w(D("gohCnB",!0)),Elymaic:()=>new w(D("g-jCW",!0)),Ethiopic:()=>new w(D("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new w(D("gqjClBEcJB",!0)),Georgian:()=>new w(D("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new w(D("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new w(D("w5gCa",!0)),Grantha:()=>new w(D("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new w(D("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new w(D("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new w(D("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new w(D("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new w(D("go4C5B",!0)),Han:()=>new w(D("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new w(D("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new w(D("gojCnBJJ",!0)),Hanunoo:()=>new w(D("g5FU",!0)),Hatran:()=>new w(D("gniCSCBGE",!0)),Hebrew:()=>new w(D("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new w(D("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new w(D("giiCVCI",!0)),Inherited:()=>new w(D("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new w(D("g7iCSGH",!0)),Inscriptional_Parthian:()=>new w(D("g6iCVDH",!0)),Javanese:()=>new w(D("gsqBtCDJFB",!0)),Kaithi:()=>new w(D("gkkCiCLA",!0)),Kannada:()=>new w(D("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new w(D("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new w(D("g4nCQCoBEc",!0)),Kayah_Li:()=>new w(D("goqBtBCA",!0)),Kharoshthi:()=>new w(D("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new w(D("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new w(D("g8F9CDJHJnPf",!0)),Khojki:()=>new w(D("gwkCRCuB",!0)),Khudawadi:()=>new w(D("w1kC6BGJ",!0)),Kirat_Rai:()=>new w(D("gq7C5B",!0)),Lao:()=>new w(D("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new w(D("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new w(D("ggH3BEOEC",!0)),Limbu:()=>new w(D("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new w(D("gwhC2JKVLH",!0)),Linear_B:()=>new w(D("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new w(D("wmpBvBx1eA",!0)),Lycian:()=>new w(D("g0gCc",!0)),Lydian:()=>new w(D("gpiCZGA",!0)),Mahajani:()=>new w(D("wqkCmB",!0)),Makasar:()=>new w(D("g3nCY",!0)),Malayalam:()=>new w(D("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new w(D("giCbDA",!0)),Manichaean:()=>new w(D("g2iCmBFL",!0)),Marchen:()=>new w(D("wjnCfDVCN",!0)),Masaram_Gondi:()=>new w(D("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new w(D("gy7C6C",!0)),Meetei_Mayek:()=>new w(D("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new w(D("gg6DkGDP",!0)),Meroitic_Cursive:()=>new w(D("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new w(D("gsiCf",!0)),Miao:()=>new w(D("g47CqCF4BIQ",!0)),Modi:()=>new w(D("gwlCkCMJ",!0)),Mongolian:()=>new w(D("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new w(D("gy6CeCJFB",!0)),Multani:()=>new w(D("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new w(D("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new w(D("gkiCeJI",!0)),Nag_Mundari:()=>new w(D("wm5DpB",!0)),Nandinagari:()=>new w(D("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new w(D("gsGrBFZHKEB",!0)),Newa:()=>new w(D("gglC7CCE",!0)),Nko:()=>new w(D("g+B6BDC",!0)),Nushu:()=>new w(D("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new w(D("go4DsBENDJFB",!0)),Ogham:()=>new w(D("g0Fc",!0)),Ol_Chiki:()=>new w(D("wiHvB",!0)),Ol_Onal:()=>new w(D("wu5DqBFA",!0)),Old_Hungarian:()=>new w(D("gkjCyBOyBIF",!0)),Old_Italic:()=>new w(D("g4gCjBKC",!0)),Old_North_Arabian:()=>new w(D("g0iCf",!0)),Old_Permic:()=>new w(D("w6gCqB",!0)),Old_Persian:()=>new w(D("g9gCjBFN",!0)),Old_Sogdian:()=>new w(D("g4jCnB",!0)),Old_South_Arabian:()=>new w(D("gziCf",!0)),Old_Turkic:()=>new w(D("ggjCoC",!0)),Old_Uyghur:()=>new w(D("w7jCZ",!0)),Oriya:()=>new w(D("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new w(D("wlhCjBFjB",!0)),Osmanya:()=>new w(D("gkhCdDJ",!0)),Pahawh_Hmong:()=>new w(D("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new w(D("gjiCf",!0)),Pau_Cin_Hau:()=>new w(D("g2mC4B",!0)),Phags_Pa:()=>new w(D("giqB3B",!0)),Phoenician:()=>new w(D("goiCbEA",!0)),Psalter_Pahlavi:()=>new w(D("g8iCRIDNG",!0)),Rejang:()=>new w(D("wpqBjBMA",!0)),Runic:()=>new w(D("g1FqCEK",!0)),Samaritan:()=>new w(D("ggCtBDO",!0)),Saurashtra:()=>new w(D("gkqBlCJL",!0)),Sharada:()=>new w(D("gskC-ChsCH",!0)),Shavian:()=>new w(D("wihCvB",!0)),Siddham:()=>new w(D("gslC1BDlB",!0)),Sidetic:()=>new w(D("gqiCZ",!0)),SignWriting:()=>new w(D("gg2DrUQECO",!0)),Sinhala:()=>new w(D("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new w(D("w5jCpB",!0)),Sora_Sompeng:()=>new w(D("wmkCYIJ",!0)),Soyombo:()=>new w(D("wymCyC",!0)),Sundanese:()=>new w(D("g8G-BhIH",!0)),Sunuwar:()=>new w(D("g+mChBPJ",!0)),Syloti_Nagri:()=>new w(D("ggqBsB",!0)),Syriac:()=>new w(D("g4BNC7BDCxIK",!0)),Tagalog:()=>new w(D("g4FVKA",!0)),Tagbanwa:()=>new w(D("g7FMCCCB",!0)),Tai_Le:()=>new w(D("wqGdDE",!0)),Tai_Tham:()=>new w(D("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new w(D("g0qBiCZE",!0)),Tai_Yo:()=>new w(D("g25DeCVJB",!0)),Takri:()=>new w(D("g0lC5BHJ",!0)),Tamil:()=>new w(D("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new w(D("wz6CuCCJ",!0)),Tangut:()=>new w(D("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new w(D("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new w(D("g8BxB",!0)),Thai:()=>new w(D("hwD5BGb",!0)),Tibetan:()=>new w(D("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new w(D("wpL3BIBPA",!0)),Tirhuta:()=>new w(D("gklCnCJJ",!0)),Todhri:()=>new w(D("guhCzB",!0)),Tolong_Siki:()=>new w(D("wtnCrBFJ",!0)),Toto:()=>new w(D("w04De",!0)),Tulu_Tigalari:()=>new w(D("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new w(D("g8gCdCA",!0)),Unknown:()=>new w(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new w(D("gopBrJ",!0)),Vithkuqi:()=>new w(D("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new w(D("g24D5BGA",!0)),Warang_Citi:()=>new w(D("glmCyCNA",!0)),Yezidi:()=>new w(D("g0jCpBCCDB",!0)),Yi:()=>new w(D("ggoBskBE2B",!0)),Zanabazar_Square:()=>new w(D("gwmCnC",!0))});static FOLD_CATEGORIES=new hl({L:()=>new w(D("laA",!0)),LC:()=>new w(D("laA",!0)),Ll:()=>new w(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new w(D("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new w(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new w(D("5cgBgBlgHAB",!1)),Mn:()=>new w(D("5cgBgBlgHAB",!1)),Emoji:()=>new w(D("8mJA",!0)),Extended_Pictographic:()=>new w(D("8mJA",!0)),Lowercase:()=>new w(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new w(D("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new w(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new hl({Common:()=>new w(D("8cgBgB",!1)),Greek:()=>new w(D("1FwUwU",!1)),Inherited:()=>new w(D("5cgBgBlgHAB",!1))})},Qd=null,ie=class Bt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Bt.RUNE_ERROR||e>=Bt.MIN_HIGH_SURROGATE&&e<=Bt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=Bt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Bt.is32(e,t)}static isPrint(e){return e<=Bt.MAX_LATIN1?e>=32&&e<Bt.MAX_ASCII||e>=161&&e!==173:Bt.is(Ot.Print,e)}static simpleFold(e){if(Ot.CASE_ORBIT.has(e))return Ot.CASE_ORBIT.get(e);if(e<=Bt.MAX_ASCII){let t=K.toLowerCase(e);return t!==e?t:K.toUpperCase(e)}return e}static foldOrbits(){if(Qd===null){let e=Array.from(Ot.CASE_ORBIT.keys());for(let i=0;i<=Bt.MAX_ASCII;i++)Ot.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>Bt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=Bt.simpleFold(t[i]);a!==t[i];a=Bt.simpleFold(a))s.push(a)}n[t.length]=s.length,Qd={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return Qd}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Bt.MAX_ASCII&&t<=Bt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Bt.simpleFold(e);n!==e;n=Bt.simpleFold(n))if(n===t)return!0;return!1}},Qo=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},ke=class extends Qo{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Jo=class extends Qo{constructor(r){super(r),this.name="RE2JSCompileException"}},Ht=class extends Qo{constructor(r){super(r),this.name="RE2JSGroupException"}},Ny=class extends Qo{constructor(r){super(r),this.name="RE2JSFlagsException"}},ml=class extends Qo{constructor(r){super(r),this.name="RE2JSInternalException"}},uf=256,ky=new Uint8Array(uf);for(let r=0;r<uf;r++)ky[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var Yd=null,Xd=null,J=class Ne{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Ne.typeName(e)}static checkPattern(e){if(!Ne.isString(e))throw new TypeError(`The pattern must be a string, not ${Ne.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Ne.checkInput(e),!Ne.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Ne.isString(e)&&!Ne.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Ne.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Ne.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Ne.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Ne.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Ne.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Ne.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Ne.isString(e))throw new TypeError(`${t} must be a string, not ${Ne.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Ne.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Ne.typeName(e)}`)}static checkFlags(e){let t=yt.MULTILINE|yt.DOTALL|yt.CASE_INSENSITIVE|yt.DISABLE_UNICODE_GROUPS|yt.LONGEST_MATCH|yt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new Ny("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return K.CODES[0]<=e&&e<=K.CODES[9]||K.CODES.a<=e&&e<=K.CODES.z||K.CODES.A<=e&&e<=K.CODES.Z}static unhex(e){return K.CODES[0]<=e&&e<=K.CODES[9]?e-K.CODES[0]:K.CODES.a<=e&&e<=K.CODES.f?e-K.CODES.a+10:K.CODES.A<=e&&e<=K.CODES.F?e-K.CODES.A+10:-1}static escapeRune(e){let t="";if(ie.isPrint(e))Ne.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case K.CODES['"']:t+='\\"';break;case K.CODES["\\"]:t+="\\\\";break;case K.CODES["	"]:t+="\\t";break;case K.CODES[`
`]:t+="\\n";break;case K.CODES["\r"]:t+="\\r";break;case K.CODES["\b"]:t+="\\b";break;case K.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>ie.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<uf?ky[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Ne.EMPTY_BEGIN_TEXT|Ne.EMPTY_BEGIN_LINE),e===10&&(n|=Ne.EMPTY_BEGIN_LINE),t<0&&(n|=Ne.EMPTY_END_TEXT|Ne.EMPTY_END_LINE),t===10&&(n|=Ne.EMPTY_END_LINE),Ne.isWordRune(e)!==Ne.isWordRune(t)?n|=Ne.EMPTY_WORD_BOUNDARY:n|=Ne.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Ne.checkString(e,"The text to quote"),Ne.toText(e).split("").map(t=>Ne.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>ie.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Yd||(Yd=new TextEncoder),Yd.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===ie.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===ie.MIN_LOW_SURROGATE?(i=ie.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Xd||(Xd=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Xd.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-ie.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(ie.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(ie.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Oy=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Vs=class rf{static Encoding=Oy(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===rf.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===rf.Encoding.UTF_16}},Z_=class extends Vs{constructor(r=null){super(),this.given=r,this.bytes=J.toBytes(r),this.bytes!==null&&J.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return Vs.Encoding.UTF_8}asCharSequence(){return J.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},wv=class extends Vs{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return Vs.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return J.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Ms=class{static utf16(r){return J.checkStringInput(r),new wv(J.toText(r))}static utf8(r){return J.checkInput(r),J.isByteArray(r)?new Z_(r):new Z_(J.stringToUtf8ByteArray(J.toText(r)))}},xt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},Iv=class ea extends xt{static RUNE_ERROR_STEP=ie.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),J.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return xt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return ea.RUNE_ERROR_STEP;if(e+n>this.end)return ea.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return ea.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return ea.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return ea.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:ie.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:ie.RUNE_ERROR}return J.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},Dv=class extends xt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return xt.EOF();let e=this.charSequence.charCodeAt(r);if(e<ie.MIN_HIGH_SURROGATE||e>ie.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=ie.MIN_LOW_SURROGATE&&t<=ie.MAX_LOW_SURROGATE?(e-ie.MIN_HIGH_SURROGATE)*1024+(t-ie.MIN_LOW_SURROGATE)+ie.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return J.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},xe=class{static fromUTF8(r,e=0,t=r.length,n=t){return new Iv(J.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return J.checkStringInput(r),r=J.toText(r),t=t??r.length,new Dv(r,e,t,n??t)}},ey=class xy{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return J.checkString(e,"The text to quote"),e=J.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===K.CODES["\\"]||s===K.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===K.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof Vs?this.resetMatcherInput(t):J.isByteArray(t)?this.resetMatcherInput(Ms.utf8(t)):this.resetMatcherInput(Ms.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=q.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Vs||(J.isByteArray(e)?e=Ms.utf8(e):e=Ms.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(J.isString(e)){e=J.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(J.isString(e)){e=J.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(J.isString(e)){e=J.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Ht(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Ht("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Ht(`Group index out of bounds: ${J.describe(e)}`);if(!this.hasMatch)throw new Ht("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Ht("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,q.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,q.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Ht(`start index out of bounds: ${J.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?xe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):xe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,q.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?J.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(J.checkString(e,"The replacement"),e=J.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===K.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Ht("character to be escaped is missing");n=i,i++;continue}if(a===K.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Ht("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(K.CODES[0]<=o&&o<=K.CODES[9]){let c=o-K.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<K.CODES[0]||d>K.CODES[9]||c*10+d-K.CODES[0]>this.patternGroupCount)break;c=c*10+d-K.CODES[0]}if(c>this.patternGroupCount)throw new Ht(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===K.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==K.CODES["}"];)c++;if(c>=s)throw new Ht("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new Ht("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===K.CODES.$)s+="$",i+=2;else if(c===K.CODES["&"])s+=this.group(0),i+=2;else if(c===K.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===K.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let g=this.group(h);g!==null&&(s+=g)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===K.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){J.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":J.toText(e),o=null;if(i){if(this.groupCount()>=xy.MAX_REPLACER_ARGS)throw new Ht("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},V=class dt{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return dt.RUNE<=e&&e<=dt.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=J.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?ie.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?ie.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case dt.ALT:return`alt -> ${this.out}, ${this.arg}`;case dt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case dt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case dt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case dt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case dt.FAIL:return"fail";case dt.NOP:return`nop -> ${this.out}`;case dt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case dt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case dt.RUNE:return this.runes===null?"rune <null>":["rune ",dt.escapeRunes(this.runes),(this.arg&q.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case dt.RUNE1:return`rune1 ${dt.escapeRunes(this.runes)} -> ${this.out}`;case dt.RUNE_ANY:return`any -> ${this.out}`;case dt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},ty=class Ly{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Ly.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Tv=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Fy=class sf{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new sf;return t.prog=e.prog,t.re2=e,t.q0=new ty(t.prog.numInst()),t.q1=new ty(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?J.emptyInts():J.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===J.EMPTY_ALL||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,g=this.q1,I=e.step(c),p=I>>3,k=I&7,x=-1,$=0;I!==xt.EOF()&&(I=e.step(c+k),x=I>>3,$=I&7);let ee=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,ee):this.spawnLookbehinds(d,c,ee));;){if(d.mainThreads===0){if((i&J.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==q.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&x!==this.re2.prefixRune&&e.canCheckPrefix()){let pe=e.index(this.re2,c);if(pe<0)break;c+=pe,I=e.step(c),p=I>>3,k=I&7,I=e.step(c+k),x=I>>3,$=I&7,ee=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===q.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,ee)));let W=c+k;if(ee=e.context(W),this.step(d,g,c,W,p,ee,n,c===e.endPos()),k===0||this.ncap===0&&this.matched)break;c+=k,p=x,k=$,p!==-1&&(I=e.step(c+k),x=I>>3,$=I&7);let de=d;d=g,g=de}return d.clear(),g.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===J.EMPTY_ALL)return[];if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,g=-1,I=0;l!==xt.EOF()&&(l=e.step(i+d),g=l>>3,I=l&7);let p=i===0?J.emptyOpContext(-1,h):e.context(i),k=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,p);!(o.mainThreads===0&&((s&J.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&i!==0));){(i===0||n===q.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,p);let x=i+d;p=e.context(x);for(let ee=0;ee<o.size;ee++){let W=o.densePcs[ee],de=this.prog.inst[W];if(de.op!==V.MATCH&&!V.isRuneOp(de.op))continue;let pe=o.threadOf[ee]*this.ncap,ce=!1;switch(de.op){case V.MATCH:if(n===q.ANCHOR_BOTH&&i!==e.endPos())break;k.add(de.arg);break;case V.RUNE:ce=de.matchRune(h);break;case V.RUNE1:ce=h===de.runes[0];break;case V.RUNE_ANY:ce=!0;break;case V.RUNE_ANY_NOT_NL:ce=h!==10;break;default:continue}ce&&this.add(c,de.out,x,o.denseCaps,pe,p)}if(o.clear(),d===0)break;i+=d,h=g,d=I,h!==-1&&(l=e.step(i+d),g=l>>3,I=l&7);let $=o;o=c,c=$}return c.clear(),Array.from(k).sort((x,$)=>x-$)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],g=this.prog.inst[d];if(g.op!==V.MATCH&&!V.isRuneOp(g.op))continue;let I=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[I])continue;let p=!1;switch(g.op){case V.MATCH:if(o===q.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[I+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,I)),l||(e.size=0),this.matched=!0;break;case V.RUNE:p=g.matchRune(i);break;case V.RUNE1:p=i===g.runes[0];break;case V.RUNE_ANY:p=!0;break;case V.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,g.out,s,e.denseCaps,I,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&V.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>sf.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case V.FAIL:t=0;break;case V.ALT:case V.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case V.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case V.NOP:t=d.out;break;case V.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case V.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case V.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case V.MATCH:case V.RUNE:case V.RUNE1:case V.RUNE_ANY:case V.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let g=e.threads*this.ncap;e.threadOf[h]=e.threads++,g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap),this.copyCaps(e.denseCaps,g,s,i)}t=0;break;default:throw new ml("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},bv=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},ny=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},ry=(r,e,t,n)=>r.flag===t&&ny(r.nfaStates,e)&&ny(r.matchIDs,n),Zd=[],$o=-1,Bl=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&cf.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},cf=class ft{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===V.LB_WRITE||s===V.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case V.RUNE:case V.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&q.FOLD_CASE)!==0)for(let a=ie.simpleFold(i.runes[0]);a!==i.runes[0];a=ie.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case V.RUNE_ANY_NOT_NL:t(10,10);break;case V.EMPTY_WIDTH:(i.arg&(J.EMPTY_BEGIN_LINE|J.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(J.EMPTY_WORD_BOUNDARY|J.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(ie.MAX_LATIN1+1);for(let s=0;s<=ie.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=ie.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case V.ALT:case V.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case V.NOP:case V.CAPTURE:s.push(o.out);break;case V.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=bv(e,t,n),i=this.stateCache.get(s);if(i instanceof Bl){if(ry(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(ry(i[c],e,t,n))return i[c]}let a=ft.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new Bl(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof Bl?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:ft.ARRAY_OVERHEAD+ft.ELEMENT_SIZE*t.length;return ft.STATE_OVERHEAD+ft.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof Bl?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&ft.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=ft.FLAG_MATCH),i|=s.needflags<<ft.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=ft.TABLE_OVERHEAD+ft.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===q.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===q.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let ee=i[t];if(ee!==null)return ee}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>ft.FLAG_NEED_SHIFT,o=e.flag&ft.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=J.EMPTY_END_LINE,l|=J.EMPTY_BEGIN_LINE),n===$o&&(c|=J.EMPTY_END_LINE|J.EMPTY_END_TEXT);let h=(e.flag&ft.FLAG_LAST_WORD)!==0,d=n!==$o&&J.isWordRune(n);c|=d===h?J.EMPTY_NO_WORD_BOUNDARY:J.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(c&~o&a)!==0&&(g=this.closure(g,c).pcs);let I=[],p=!1,k=Zd;for(let ee=0;ee<g.length;ee++){let W=this.prog.getInst(g[ee]);W.op===V.MATCH?(p||(p=!0,k=[]),k.push(W.arg)):n!==$o&&V.isRuneOp(W.op)&&W.matchRune(n)&&I.push(W.out)}k.length>1&&k.sort((ee,W)=>ee-W),s===q.UNANCHORED&&n!==$o&&I.push(this.prog.start);let x=l;p&&(x|=ft.FLAG_MATCH),d&&(x|=ft.FLAG_LAST_WORD);let $=this.makeState(I,x,k);return $===null?null:(i[t]=$,$)}start(e,t){let n=e.context(t),s;if((n&J.EMPTY_BEGIN_TEXT)!==0)s=J.EMPTY_BEGIN_TEXT|J.EMPTY_BEGIN_LINE;else if((n&J.EMPTY_BEGIN_LINE)!==0)s=J.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&J.isWordRune(a>>3);s=(n&J.EMPTY_WORD_BOUNDARY)!==0!==o?ft.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Zd),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Zd),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<ft.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===q.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),g=d>>3,I=d&7;if(I===0)break;let p=g<=ie.MAX_LATIN1?o[g]:this.runeClass(g),k=c&&s.next!==null?s.next[p]:null;if(k===null&&(k=this.stepOrReset(s,p,g,n,h,l),k===null))return null;if(s=k,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=I}return s=this.stepOrReset(s,this.numClasses,$o,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==q.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==q.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Av=32,vv=500,ef=256,Sv=262144,Rv=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(ef),this.jobArg=new Uint8Array(ef),this.jobPos=new Int32Array(ef),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Av-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==V.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case V.FAIL:break;case V.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case V.ALT_MATCH:{let d=r.prog.getInst(h.out);if(V.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case V.RUNE:{let d=e.step(c);if(d===xt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case V.RUNE1:{let d=e.step(c);if(d===xt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case V.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===xt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case V.RUNE_ANY:{let d=e.step(c);if(d===xt.EOF())break;c+=d&7,a=h.out;continue}case V.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case V.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case V.NOP:a=h.out;continue;case V.MATCH:{if(s===q.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case V.LB_WRITE:case V.LB_CHECK:throw new ml("Backtracker cannot evaluate Lookbehind instructions");default:throw new ml("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},dl=[],fl=class My{static shouldBacktrack(e){return e.numInst()<=vv}static maxBitStateLen(e){return My.shouldBacktrack(e)?Math.floor(Sv/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===J.EMPTY_ALL||(s===q.ANCHOR_START||s===q.ANCHOR_BOTH)&&n!==0||(a&J.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=dl.length>0?dl.pop():new Rv,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&J.EMPTY_BEGIN_TEXT)!==0||s!==q.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let I=t.index(e,n);if(I<0)break;n+=I}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let g=t.step(n);d=g===xt.EOF()?0:g&7}}if(!l)return dl.push(o),null;let h=i===0?[]:J.toArray(o.matchcap.subarray(0,i));return dl.push(o),h}},sy=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},Pv=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,g=I=>{let p=I?r:e,k=I?a:o,x=I?t:n;return d>0&&p[k]<=c[d]?!1:(c.push(p[k],p[k+1]),I?a+=2:o+=2,d+=2,l.push(x),!0)};for(;a<s||o<i;)if(o>=i?h=g(!0):a>=s||e[o]<r[a]?h=g(!1):h=g(!0),!h)return null;return{merged:c,next:l}},Nv=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new V(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},kv=r=>{let e=new Nv(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==V.ALT&&n.op!==V.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==V.ALT&&a.op!==V.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==V.ALT&&a.op!==V.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===V.ALT||o.op===V.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Ov=r=>{let e=new sy(r.inst.length),t=new sy(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=af.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case V.ALT:case V.ALT_MATCH:{let d=s[h.out],g=s[h.arg];if(d&&g)return!1;if(g){let x=h.out;h.out=h.arg,h.arg=x;let $=d;d=g,g=$}d&&(s[l]=!0,h.op=V.ALT_MATCH);let I=n[h.out]||[],p=n[h.arg]||[];if(!a(I.length+p.length))return!1;let k=Pv(I,p,h.out,h.arg);if(!k)return!1;n[l]=new Int32Array(k.merged),h.next=new Uint32Array(k.next);break}case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case V.MATCH:case V.FAIL:s[l]=h.op===V.MATCH;break;case V.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&q.FOLD_CASE)!==0){let g=h.runes[0];d.push(g,g);for(let I=ie.simpleFold(g);I!==g;I=ie.simpleFold(I))d.push(I,I);if(d.sort((I,p)=>I-p),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let g=0;g<h.runes.length;g++)d.push(h.runes[g])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=V.RUNE;break}case V.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&q.FOLD_CASE)!==0){let g=h.runes[0];d.push(g,g);for(let I=ie.simpleFold(g);I!==g;I=ie.simpleFold(I))d.push(I,I);d.sort((I,p)=>I-p)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=V.RUNE;break}case V.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,ie.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case V.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,ie.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let g=h.length-1,I=h[g],p=r.inst[I];if(d[g]===0){if(t.contains(I)){h.pop(),d.pop();continue}t.insert(I)}let k=0;switch(p.op){case V.ALT:case V.ALT_MATCH:k=2;break;case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:k=1}if(d[g]<k){h.push(d[g]===0?p.out:p.arg),d[g]++,d.push(0);continue}if(h.pop(),d.pop(),!o(I))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},xv=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case V.ALT:case V.ALT_MATCH:case V.RUNE:break;case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:case V.MATCH:case V.FAIL:r.inst[t].next=null;break;case V.RUNE1:case V.RUNE_ANY:case V.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},af=class of{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=of.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==V.EMPTY_WIDTH||(t.arg&J.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===V.ALT||e.inst[i].op===V.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case V.ALT:case V.ALT_MATCH:if(o===V.MATCH||e.inst[a.arg].op===V.MATCH)return null;break;case V.EMPTY_WIDTH:if(o===V.MATCH){if((a.arg&J.EMPTY_END_TEXT)===J.EMPTY_END_TEXT)continue;return null}break;default:if(o===V.MATCH&&n)return null}}let s=kv(e);return s=Ov(s),s!==null&&xv(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===V.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,g=xt.EOF(),I=-1,p=0;l!==xt.EOF()&&(g=t.step(n+d),g!==xt.EOF()&&(I=g>>3,p=g&7));let k=t.context(n),x=a.start,$;for(;;){switch($=a.inst[x],x=$.out,$.op){case V.MATCH:return s===q.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:J.toArray(o));case V.RUNE:if(!$.matchRune(h))return null;break;case V.RUNE1:if(h!==$.runes[0])return null;break;case V.RUNE_ANY:break;case V.RUNE_ANY_NOT_NL:if(h===10)return null;break;case V.ALT:case V.ALT_MATCH:x=of.next($,h);continue;case V.FAIL:return null;case V.NOP:continue;case V.EMPTY_WIDTH:if(($.arg&~k)!==0)return null;continue;case V.CAPTURE:$.arg<o.length&&(o[$.arg]=n);continue;default:throw new ml("bad inst")}if(d===0)break;n+=d,k=I===-1?t.context(n):J.emptyOpContext(h,I),h=I,d=p,h!==-1&&(g=t.step(n+d),g!==xt.EOF()?(I=g>>3,p=g&7):(I=-1,p=0))}return c?i===0?[]:J.toArray(o):null}},N=class le{static Op=Oy(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=le.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===K.CODES["-"]?"\\":""}static fromRegexp(e){let t=new le(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case le.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case le.Op.EMPTY_MATCH:e+="(?:)";break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:{let t=this.subs[0];switch(t.op>le.Op.CAPTURE||t.op===le.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case le.Op.STAR:e+="*";break;case le.Op.PLUS:e+="+";break;case le.Op.QUEST:e+="?";break;case le.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&q.NON_GREEDY)!==0&&(e+="?");break}case le.Op.CONCAT:for(let t of this.subs)t.op===le.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case le.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case le.Op.LITERAL:(this.flags&q.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=J.escapeRune(t);(this.flags&q.FOLD_CASE)!==0&&(e+=")");break;case le.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case le.Op.ANY_CHAR:e+="(?s:.)";break;case le.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case le.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case le.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==le.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case le.Op.BEGIN_TEXT:e+="\\A";break;case le.Op.END_TEXT:(this.flags&q.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case le.Op.BEGIN_LINE:e+="^";break;case le.Op.END_LINE:e+="$";break;case le.Op.WORD_BOUNDARY:e+="\\b";break;case le.Op.NO_WORD_BOUNDARY:e+="\\B";break;case le.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===ie.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=le.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=J.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=le.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=J.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===le.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!le.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<le.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case le.Op.ALTERNATE:case le.Op.CONCAT:return e.subs.length;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:case le.Op.CAPTURE:case le.Op.PLB:case le.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof le)||e.op!==t.op)return!1;switch(e.op){case le.Op.END_TEXT:if((e.flags&q.WAS_DOLLAR)!==(t.flags&q.WAS_DOLLAR))return!1;break;case le.Op.LITERAL:case le.Op.CHAR_CLASS:if((e.flags&q.FOLD_CASE)!==(t.flags&q.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case le.Op.ALTERNATE:case le.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY))return!1;break;case le.Op.REPEAT:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case le.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case le.Op.PLB:case le.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},lf=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},iy=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let p of r){let k=0;for(let x=0;x<p.length;x++){let $=k*e+p[x],ee=t.get($);ee===void 0&&(ee=n.length,t.set($,ee),n.push(k),s.push(p[x]),i.push(i[k]+1),a.push(0)),k=ee}a[k]=1}let o=n.length,c=new Int32Array(o-1);for(let p=1;p<o;p++)c[p-1]=p;c.sort((p,k)=>n[p]-n[k]||s[p]-s[k]);let l=new Int32Array(o+1);for(let p=1;p<o;p++)l[n[p]+1]++;for(let p=0;p<o;p++)l[p+1]+=l[p];let h=new Int32Array(o-1);for(let p=0;p<c.length;p++)h[p]=s[c[p]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let p=0;p<o;p++)d[p]=p;d.sort((p,k)=>i[p]-i[k]);let g=new Int32Array(o),I=Uint8Array.from(a);for(let p=1;p<o;p++){let k=d[p],x=n[k];if(x!==0){let $=g[x],ee=this.next($,s[k]);for(;ee<0&&$!==0;)$=g[$],ee=this.next($,s[k]);g[k]=ee>=0?ee:0}I[k]|=I[g[k]]}this.fail=g,this.match=I,this.maxLength=i.reduce((p,k)=>Math.max(p,k),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},Lv=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},Te=class ta{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===ta.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new iy(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new iy(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case ta.Type.NONE:return!0;case ta.Type.EXACT:return this.occursFrom(e,t,n);case ta.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case ta.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},Fv=class na{static build(e){if(!e)return new Te(Te.Type.NONE);let t=lf.walk(e,na.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===Te.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>na.leaf(e),enter:e=>na.enter(e),child:(e,t,n)=>na.child(e,t,n),leave:(e,t)=>na.leave(e,t)};static leaf(e){if(e.op!==N.Op.LITERAL)return new Te(Te.Type.NONE);if(e.runes.length===0||(e.flags&q.FOLD_CASE)!==0)return new Te(Te.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(ie.isUnsearchable(e.runes[s]))return new Te(Te.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new Te(Te.Type.EXACT);return n.str=t,n.bytes=J.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case N.Op.CAPTURE:case N.Op.PLUS:return{result:void 0,subs:null,sub:null};case N.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new Te(Te.Type.NONE)};case N.Op.CONCAT:return{result:void 0,pf:new Te(Te.Type.AND),subs:[]};case N.Op.ALTERNATE:return{result:void 0,pf:new Te(Te.Type.OR),subs:[]};default:return{result:new Te(Te.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===Te.Type.AND){if(n.type===Te.Type.NONE)return;if(n.type===Te.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===Te.Type.NONE){t.result=new Te(Te.Type.NONE);return}if(n.type===Te.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===Te.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===Te.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>Te.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new Te(Te.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new Te(Te.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==Te.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>Te.MAX_AC_UNITS?new Te(Te.Type.NONE):(n.allExact=!0,n.cost=1,n):o>Te.MAX_SCANS?new Te(Te.Type.NONE):(n.cost=o,n)}},on=class{constructor(r=0,e=0){this.head=r,this.tail=e}},Mv=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new V(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case V.ALT:case V.ALT_MATCH:e.push(n.out,n.arg);break;case V.MATCH:case V.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===V.NOP||e.op===V.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!V.isRuneOp(e.op)||e.runes.length!==1)return[e.op===V.MATCH,r];for(;V.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&q.FOLD_CASE)===0&&!ie.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===V.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case V.EMPTY_WIDTH:r|=t.arg;break;case V.FAIL:return-1;case V.CAPTURE:case V.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new on(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Re=class{constructor(r,e){this.sign=r,this.cls=e}},ay=[48,57],oy=[9,10,12,13,32,32],uy=[48,57,65,90,95,95,97,122],cy=new Map([["\\d",new Re(1,ay)],["\\D",new Re(-1,ay)],["\\s",new Re(1,oy)],["\\S",new Re(-1,oy)],["\\w",new Re(1,uy)],["\\W",new Re(-1,uy)]]),ly=[48,57,65,90,97,122],hy=[65,90,97,122],By=[0,127],dy=[9,9,32,32],fy=[0,31,127,127],py=[48,57],gy=[33,126],my=[97,122],Cy=[32,126],Ey=[33,47,58,64,91,96,123,126],_y=[9,13,32,32],yy=[65,90],wy=[48,57,65,90,95,95,97,122],Iy=[48,57,65,70,97,102],Dy=new Map([["[:alnum:]",new Re(1,ly)],["[:^alnum:]",new Re(-1,ly)],["[:alpha:]",new Re(1,hy)],["[:^alpha:]",new Re(-1,hy)],["[:ascii:]",new Re(1,By)],["[:^ascii:]",new Re(-1,By)],["[:blank:]",new Re(1,dy)],["[:^blank:]",new Re(-1,dy)],["[:cntrl:]",new Re(1,fy)],["[:^cntrl:]",new Re(-1,fy)],["[:digit:]",new Re(1,py)],["[:^digit:]",new Re(-1,py)],["[:graph:]",new Re(1,gy)],["[:^graph:]",new Re(-1,gy)],["[:lower:]",new Re(1,my)],["[:^lower:]",new Re(-1,my)],["[:print:]",new Re(1,Cy)],["[:^print:]",new Re(-1,Cy)],["[:punct:]",new Re(1,Ey)],["[:^punct:]",new Re(-1,Ey)],["[:space:]",new Re(1,_y)],["[:^space:]",new Re(-1,_y)],["[:upper:]",new Re(1,yy)],["[:^upper:]",new Re(-1,yy)],["[:word:]",new Re(1,wy)],["[:^word:]",new Re(-1,wy)],["[:xdigit:]",new Re(1,Iy)],["[:^xdigit:]",new Re(-1,Iy)]]),Ty=new WeakMap,vr=class xs{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=J.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Ty.get(e)??Math.max(xs.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Ty.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||xs.isClean(this.r,this.len))return this;xs.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&q.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(xs.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=ie.MIN_FOLD&&t>=ie.MAX_FOLD)return this.appendRange(e,t);if(t<ie.MIN_FOLD||e>ie.MAX_FOLD)return this.appendRange(e,t);e<ie.MIN_FOLD&&(this.appendRange(e,ie.MIN_FOLD-1),e=ie.MIN_FOLD),t>ie.MAX_FOLD&&(this.appendRange(ie.MAX_FOLD+1,t),t=ie.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=ie.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=ie.MAX_RUNE&&this.appendRange(t,ie.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=ie.MAX_RUNE&&this.appendRange(t,ie.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=ie.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=ie.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new xs().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return xs.charClassToString(this.r,this.len)}},Vv=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=J.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Cl=class ue{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new w(new Uint32Array([0,ie.MAX_RUNE,1]));static ASCII_TABLE=new w(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new w(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:ue.ANY_TABLE,fold:ue.ANY_TABLE,sign:1}:e==="Ascii"?{tab:ue.ASCII_TABLE,fold:ue.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Ot.CATEGORIES.get("Cn"),fold:Ot.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Ot.CATEGORIES.get("LC"),fold:Ot.FOLD_CATEGORIES.get("LC"),sign:1}:Ot.CATEGORIES.has(e)?{tab:Ot.CATEGORIES.get(e),fold:Ot.FOLD_CATEGORIES.get(e),sign:1}:Ot.SCRIPTS.has(e)?{tab:Ot.SCRIPTS.get(e),fold:Ot.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<ie.MIN_FOLD||e>ie.MAX_FOLD)return e;let t=e,n=e;for(e=ie.simpleFold(e);e!==n;e=ie.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===N.Op.EMPTY_MATCH)return null;if(e.op===N.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===N.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new N(N.Op.LITERAL);return n.flags=t,n.runes=J.stringToRunes(e),n}static parse(e,t){return new ue(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=ue.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=ue.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new ke(ue.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&ie.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==K.CODES._&&!J.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=K.CODES[0]&&e.peek()<=K.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===K.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===N.Op.LITERAL&&e.runes.length===1||e.op===N.Op.CHAR_CLASS||e.op===N.Op.ANY_CHAR_NOT_NL||e.op===N.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case N.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case N.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case N.Op.ANY_CHAR_NOT_NL:return t!==K.CODES[`
`];case N.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case N.Op.ANY_CHAR:break;case N.Op.ANY_CHAR_NOT_NL:ue.matchRune(t,K.CODES[`
`])&&(e.op=N.Op.ANY_CHAR);break;case N.Op.CHAR_CLASS:{let n=new vr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===N.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case N.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=N.Op.CHAR_CLASS,e.runes=new vr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new ke(ue.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case K.CODES[1]:case K.CODES[2]:case K.CODES[3]:case K.CODES[4]:case K.CODES[5]:case K.CODES[6]:case K.CODES[7]:if(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7])break;case K.CODES[0]:{let s=n-K.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7]);i++)s=s*8+e.peek()-K.CODES[0],e.skip(1);return s}case K.CODES.x:{if(!e.more())break;if(n=e.pop(),n===K.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===K.CODES["}"])break;let c=J.unhex(n);if(c<0||(o=o*16+c,o>ie.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=J.unhex(n);if(!e.more())break;n=e.pop();let i=J.unhex(n);if(s<0||i<0)break;return s*16+i}case K.CODES.a:return K.CODES["\x07"];case K.CODES.f:return K.CODES["\f"];case K.CODES.n:return K.CODES[`
`];case K.CODES.r:return K.CODES["\r"];case K.CODES.t:return K.CODES["	"];case K.CODES.v:return K.CODES["\v"];default:if(n<=ie.MAX_ASCII&&!J.isalnum(n))return n}throw new ke(ue.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new ke(ue.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?ue.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===N.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new N(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>ue.MAX_RUNES)throw new ke(ue.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>ue.MAX_SIZE)throw new ke(ue.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===N.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(ue.MAX_SIZE/this.repeats)?this.repeats=ue.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(ue.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,ue.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case N.Op.LITERAL:n=e.runes.length;break;case N.Op.PLB:case N.Op.NLB:n=4+t.get(e.subs[0]);break;case N.Op.CAPTURE:case N.Op.STAR:n=2+t.get(e.subs[0]);break;case N.Op.PLUS:case N.Op.QUEST:n=1+t.get(e.subs[0]);break;case N.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case N.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case N.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>ue.MAX_HEIGHT)throw new ke(ue.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<ue.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!N.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===N.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~q.FOLD_CASE))return null;e.op=N.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~q.FOLD_CASE}else if(e.op===N.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&ie.simpleFold(e.runes[0])===e.runes[2]&&ie.simpleFold(e.runes[2])===e.runes[0]||e.op===N.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&ie.simpleFold(e.runes[0])===e.runes[1]&&ie.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|q.FOLD_CASE))return null;e.op=N.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|q.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==N.Op.LITERAL||i.op!==N.Op.LITERAL||(s.flags&q.FOLD_CASE)!==(i.flags&q.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(N.Op.LITERAL);return n.flags=t,(t&q.FOLD_CASE)!==0&&(e=ue.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=ue.MAX_GROUP_DEPTH)throw new ke(ue.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(N.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&q.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=q.NON_GREEDY),a!==-1))throw new ke(ue.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new ke(ue.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(N.isPseudoOp(l.op))throw new ke(ue.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===N.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new ke(ue.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===N.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(N.Op.EMPTY_MATCH)):this.repush(this.collapse(e,N.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(N.Op.NO_MATCH)):this.repush(this.collapse(e,N.Op.ALTERNATE))}cleanAlt(e){e.op===N.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!vr.isClean(e.runes,e.runes.length))&&(e.runes=new vr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ie.MAX_RUNE?(e.runes=new Int32Array(0),e.op=N.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===ie.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=N.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===N.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===N.Op.CONCAT&&this.size!==null,s=t===N.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let g=0;g<d.subs.length;g++)c[l++]=d.subs[g];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=ue.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=ue.MAX_HEIGHT)throw new ke(ue.ERR_NESTING_DEPTH);let l=this.hoist(s,N.Op.ALTERNATE);n=ue.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=ue.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(N.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===N.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===N.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&q.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(N.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=ue.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(ue.isCharClass(e.first)||e.first.op===N.Op.REPEAT&&e.first.min===e.first.max&&ue.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&ue.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)ue.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===N.Op.EMPTY_MATCH&&e[s+1].op===N.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===N.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===N.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=N.Op.EMPTY_MATCH,e.subs=N.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===N.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=N.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===N.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=N.Op.EMPTY_MATCH,e.subs=N.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(N.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&q.LITERAL)!==0)return ue.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new Vv(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case K.CODES["("]:if((this.flags&q.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&q.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case K.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case K.CODES[")"]:this.parseRightParen(),s.skip(1);break;case K.CODES["^"]:(this.flags&q.ONE_LINE)!==0?this.op(N.Op.BEGIN_TEXT):this.op(N.Op.BEGIN_LINE),s.skip(1);break;case K.CODES.$:(this.flags&q.ONE_LINE)!==0?this.op(N.Op.END_TEXT).flags|=q.WAS_DOLLAR:this.op(N.Op.END_LINE),s.skip(1);break;case K.CODES["."]:(this.flags&q.DOT_NL)!==0?this.op(N.Op.ANY_CHAR):this.op(N.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case K.CODES["["]:this.parseClass(s);break;case K.CODES["*"]:case K.CODES["+"]:case K.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case K.CODES["*"]:a=N.Op.STAR;break;case K.CODES["+"]:a=N.Op.PLUS;break;case K.CODES["?"]:a=N.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case K.CODES["{"]:{let a=s.pos(),o=ue.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&ie.MAX_BMP)<<16>>16,this.repeat(N.Op.REPEAT,t,n,i,s,e);break}case K.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&q.PERL_X)!==0&&s.more())switch(s.pop()){case K.CODES.A:this.op(N.Op.BEGIN_TEXT);break e;case K.CODES.b:this.op(N.Op.WORD_BOUNDARY);break e;case K.CODES.B:this.op(N.Op.NO_WORD_BOUNDARY);break e;case K.CODES.C:throw new ke(ue.ERR_INVALID_ESCAPE,"\\C");case K.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let g=l.codePointAt(d);this.literal(g),d+=J.charCount(g)}break e}case K.CODES.z:this.op(N.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(N.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new vr;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new vr;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(ue.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new ke(ue.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new ke(ue.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!ue.isValidCaptureName(l))throw new ke(ue.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new ke(ue.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case K.CODES.i:s|=q.FOLD_CASE,a=!0;break;case K.CODES.m:s&=~q.ONE_LINE,a=!0;break;case K.CODES.s:s|=q.DOT_NL,a=!0;break;case K.CODES.U:s|=q.NON_GREEDY,a=!0;break;case K.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case K.CODES[":"]:case K.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===K.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new ke(ue.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(N.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===N.Op.VERTICAL_BAR&&ue.isCharClass(this.stack[e-1])&&ue.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return ue.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===N.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new ke(ue.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==N.Op.LEFT_PAREN)throw new ke(ue.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(ue.hasCapture(e))throw new ke(ue.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=N.Op.PLB:t.op=N.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=N.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&q.PERL_X)===0||!e.more()||e.pop()!==K.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=cy.has(s)?cy.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&q.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Dy.has(i)?Dy.get(i):null;if(a===null)throw new ke(ue.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&q.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&q.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===K.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new ke(ue.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==K.CODES["{"])a=J.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new ke(ue.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===K.CODES["^"]&&(s=0-s,a=a.substring(1));let o=ue.unicodeTable(a);if(o===null)throw new ke(ue.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&q.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new vr().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(N.Op.CHAR_CLASS);n.flags=this.flags;let s=new vr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&q.CLASS_NL)===0&&s.appendRange(K.CODES[`
`],K.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==K.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&q.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new ke(ue.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=ue.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=ue.parseClassChar(e,t),l<c)throw new ke(ue.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&q.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Gv=new Int32Array([0,K.CODES[`
`]-1,K.CODES[`
`]+1,ie.MAX_RUNE]),by=new Int32Array([0,ie.MAX_RUNE]),pl=class{constructor(r=0,e=new on,t=!1){this.i=r,this.out=e,this.nullable=t}},Vy=class zo{static FIXED_INSTS=2;static compileRegexp(e){let t=new zo,n=t.compile(e);return t.prog.patch(n.out,t.newInst(V.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new zo;if(e.length===0)return t.prog.start=t.newInst(V.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(V.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(V.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Mv,this.maxInst=Cl.MAX_SIZE+zo.FIXED_INSTS,this.newInst(V.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Jo(`${Cl.ERR_LARGE}: the program needs more than ${this.maxInst-zo.FIXED_INSTS} instructions`);return this.prog.addInst(e),new pl(this.prog.numInst()-1,new on,!0)}nop(){let e=this.newInst(V.NOP);return e.out=new on(e.i<<1,e.i<<1),e}fail(){return new pl}cap(e){let t=this.newInst(V.CAPTURE);return t.out=new on(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new pl(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new on(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new on(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new on(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new on(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new pl(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(V.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new on(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(V.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=q.FOLD_CASE,(e.length!==1||ie.simpleFold(e[0])===e[0])&&(t&=~q.FOLD_CASE),s.arg=t,n.out=new on(n.i<<1,n.i<<1),(t&q.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=V.RUNE1:e.length===2&&e[0]===0&&e[1]===ie.MAX_RUNE?s.op=V.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===K.CODES[`
`]-1&&e[2]===K.CODES[`
`]+1&&e[3]===ie.MAX_RUNE&&(s.op=V.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(V.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(by,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(V.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new on(c.i<<1,c.i<<1),c}compile(e){return lf.walk(e,this.walker)}leaf(e){switch(e.op){case N.Op.NO_MATCH:return this.fail();case N.Op.EMPTY_MATCH:return this.nop();case N.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case N.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case N.Op.ANY_CHAR_NOT_NL:return this.rune(Gv,0);case N.Op.ANY_CHAR:return this.rune(by,0);case N.Op.BEGIN_LINE:return this.empty(J.EMPTY_BEGIN_LINE);case N.Op.END_LINE:return this.empty(J.EMPTY_END_LINE);case N.Op.BEGIN_TEXT:return this.empty(J.EMPTY_BEGIN_TEXT);case N.Op.END_TEXT:return this.empty(J.EMPTY_END_TEXT);case N.Op.WORD_BOUNDARY:return this.empty(J.EMPTY_WORD_BOUNDARY);case N.Op.NO_WORD_BOUNDARY:return this.empty(J.EMPTY_NO_WORD_BOUNDARY);case N.Op.CONCAT:case N.Op.ALTERNATE:return this.nop();default:throw new Jo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case N.Op.PLB:case N.Op.NLB:case N.Op.STAR:case N.Op.PLUS:case N.Op.QUEST:return{result:void 0,sub:null};case N.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case N.Op.CONCAT:case N.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Jo("regexp: unhandled case in compile")}}child(e,t,n){e.op===N.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===N.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case N.Op.PLB:case N.Op.NLB:return this.lookBehind(t.sub,e.lb);case N.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case N.Op.STAR:return this.star(t.sub,(e.flags&q.NON_GREEDY)!==0);case N.Op.PLUS:return this.plus(t.sub,(e.flags&q.NON_GREEDY)!==0);case N.Op.QUEST:return this.quest(t.sub,(e.flags&q.NON_GREEDY)!==0);case N.Op.CONCAT:case N.Op.ALTERNATE:return t.f;default:throw new Jo("regexp: unhandled case in compile")}}},Gy=class vt{static simplify(e){return e===null?null:lf.walk(e,vt.WALKER)}static WALKER={leaf:e=>vt.leaf(e),enter:e=>vt.enter(e),child:(e,t,n,s)=>vt.child(e,t,n,s),leave:(e,t)=>vt.leave(e,t)};static leaf(e){if(e.op===N.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new N(N.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ie.MAX_RUNE)return new N(N.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===ie.MAX_RUNE)return new N(N.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case N.Op.PLB:case N.Op.NLB:case N.Op.CAPTURE:case N.Op.STAR:case N.Op.PLUS:case N.Op.QUEST:return{result:void 0,subs:null,sub:null};case N.Op.CONCAT:case N.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case N.Op.REPEAT:return e.min===0&&e.max===0?{result:new N(N.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===N.Op.CONCAT){if(n.op===N.Op.NO_MATCH){t.result=new N(N.Op.NO_MATCH);return}if(n.op===N.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===N.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===N.Op.NO_MATCH){t.changed=!0;return}if(n.op===N.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case N.Op.PLB:case N.Op.NLB:case N.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=N.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case N.Op.CONCAT:case N.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new N(e.op===N.Op.CONCAT?N.Op.EMPTY_MATCH:N.Op.NO_MATCH);if(n.length===1)return n[0];let s=N.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case N.Op.STAR:case N.Op.PLUS:case N.Op.QUEST:return vt.simplify1(e.op,e.flags,t.sub,e);case N.Op.REPEAT:return vt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return vt.simplify1(N.Op.STAR,e.flags,t,null);if(e.min===1)return vt.simplify1(N.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(vt.simplify1(N.Op.PLUS,e.flags,t,null)),vt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=vt.simplify1(N.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=vt.simplify1(N.Op.QUEST,e.flags,vt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?vt.concat(n):new N(N.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===N.Op.NO_MATCH)return new N(N.Op.NO_MATCH);if(i.op!==N.Op.EMPTY_MATCH){if(i.op===N.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new N(N.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new N(N.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===N.Op.EMPTY_MATCH)return n;if(n.op===N.Op.NO_MATCH)return e===N.Op.PLUS?n:new N(N.Op.EMPTY_MATCH);if(e===n.op&&(t&q.NON_GREEDY)===(n.flags&q.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&q.NON_GREEDY)===(t&q.NON_GREEDY)&&n===s.subs[0])return s;let i=new N(e);return i.flags=t,i.subs=[n],i}},Uv=class Ls{static initTest(e){let t=Ls.compile(e),n=new Ls(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Ls.compileImpl(e,q.PERL,!1)}static compilePOSIX(e){return Ls.compileImpl(e,q.POSIX,!0)}static compileImpl(e,t,n){let s=Cl.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=Fv.build(s);s=Gy.simplify(s);let c=Vy.compileRegexp(s),l=new Ls(e,c,i,n);l.prefilter=o.type===Te.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=J.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Ls.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=af.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new cf(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===q.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===q.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new Tv(this.prog):null}createPrefilterState(){return this.prefilter!==null?new Lv(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===q.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return af.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=fl.maxBitStateLen(this.prog)?fl.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=fl.maxBitStateLen(this.prog))return fl.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Fy.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof Vs||(J.isByteArray(e)?e=Ms.utf8(e):e=Ms.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n,s):xe.fromUTF8(e.asBytes(),0,n,s),l=i===q.ANCHOR_BOTH?i:q.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n):xe.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=xe.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,q.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let g=o.step(i)&7;if(i+g>d[1]?i+=g:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,q.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let g=!0;if(d[1]===a){d[0]===c&&(g=!1);let I=e.step(a);I<0?a=i+1:a+=I&7}else a=d[1];c=d[1],g&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t);return n.length===0?null:n}},_k=class Fs{static UNANCHORED=q.UNANCHORED;static ANCHOR_START=q.ANCHOR_START;static ANCHOR_BOTH=q.ANCHOR_BOTH;constructor(e=Fs.UNANCHORED,t=0,n=8388608){if(![Fs.UNANCHORED,Fs.ANCHOR_START,Fs.ANCHOR_BOTH].includes(e))throw new Ny("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(J.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:J.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=q.PERL;(t&yt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&yt.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Jo("Cannot add patterns after compile");J.checkPattern(e),e=J.toText(e);let t=e;(this.jsFlags&yt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&yt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&yt.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Cl.parse(t,this.re2Flags);return this.regexps.push(Gy.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Vy.compileSet(this.regexps),this.dfa=new cf(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=J.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e),n=q.UNANCHORED;this.anchor===Fs.ANCHOR_START?n=q.ANCHOR_START:this.anchor===Fs.ANCHOR_BOTH&&(n=q.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Fy.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},Uy=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Hv=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=ie.MAX_RUNE&&e.push([t,ie.MAX_RUNE]),e},gl=r=>`\\x{${r.toString(16).toUpperCase()}}`,Hy=r=>r.map(([e,t])=>e===t?gl(e):`${gl(e)}-${gl(t)}`).join(""),Ay=Hy(Uy),jv=Hy(Hv(Uy)),qv="[^\\n\\r\\x{2028}\\x{2029}]",Kv="unsupported named backreference",vy="unsupported class set syntax of the v flag",$v=class Zn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Zn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!J.isString(e))return e;e=J.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],g=!1,I=null,p=0;for(;p<c;){let x=e[p];if(x==="\\"){if(p+1<c)switch(x=e[p+1],x){case"\\":a+="\\\\",p+=2;continue;case"c":if(p+2<c){let W=e[p+2].charCodeAt(0);if(W>=65&&W<=90||W>=97&&W<=122){let de=W%32;a+="\\x",a+=(de>>4).toString(16).toUpperCase(),a+=(de&15).toString(16).toUpperCase(),p+=3,o=!0;continue}}a+="c",p+=2,o=!0;continue;case"u":if(p+2<c)if(e[p+2]==="{"){let W=p+3,de=!1,pe=!1;for(;W<c;){let ce=e[W];if(ce==="}"){pe=!0;break}if(!Zn.isHexadecimal(ce))break;de=!0,W++}if(pe&&de){a+="\\x",p+=2,o=!0;continue}}else{let W=Zn.unicodeEscapeAt(e,p);if(W>=0){let de=W>=55296&&W<=56319?Zn.unicodeEscapeAt(e,p+6):-1;de>=56320&&de<=57343?(a+=gl((W-55296<<10)+(de-56320)+65536),p+=12):(a+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),o=!0;continue}}a+="u",p+=2,o=!0;continue;case"x":{let W=!1;if(p+2<c&&e[p+2]==="{"){let de=p+3,pe=!1,ce=!1;for(;de<c;){let R=e[de];if(R==="}"){ce=!0;break}if(!Zn.isHexadecimal(R))break;pe=!0,de++}ce&&pe&&(W=!0)}else p+3<c&&Zn.isHexadecimal(e[p+2])&&Zn.isHexadecimal(e[p+3])&&(W=!0);W?(a+="\\x",p+=2):(a+="x",p+=2,o=!0);continue}case"s":case"S":{l?(a+=x==="s"?Ay:jv,p+=2,e[p]==="-"&&!i&&(a+="\\-",p+=1)):(a+=(x==="s"?"[":"[^")+Ay+"]",p+=2),o=!0;continue}case"k":if(!l&&I===null){let W=e[p+2]==="<"?e.indexOf(">",p+3):-1;I=W<0?"\\k":e.substring(p,W+1)}a+="k",p+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+x,p+=2;continue;default:{if(x==="q"&&l&&i)throw new ke(vy,e.substring(h));let W=e.codePointAt(p+1);if(W>=48&&W<=57||W>=65&&W<=90||W>=97&&W<=122){let de=J.charCount(W);a+=e.substring(p+1,p+1+de),p+=de+1,o=!0}else{a+="\\";let de=J.charCount(W);a+=e.substring(p+1,p+1+de),p+=de+1}continue}}}else if(x==="/"){a+="\\/",p+=1,o=!0;continue}else if(x==="."&&!l&&n&&!s){a+=qv,p+=1,o=!0;continue}else{if(l&&i&&(x==="["||(x==="-"||x==="&")&&e[p+1]===x))throw new ke(vy,e.substring(h));if(l&&x==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){a+="\\-",p+=1,o=!0;continue}else if(x==="["){if(!l&&e[p+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",p+=2,o=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){a+="[\\x00-\\x{10FFFF}]",p+=3,o=!0;continue}l||(h=p),l=!0}else if(x==="]")l=!1;else if(!l&&x==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<c&&!"=!>)".includes(e[p+3])){g=!0,a+="(?P<",p+=3,o=!0;continue}s=Zn.dotAllInGroup(e,p+2,s)}}else!l&&x===")"&&d.length>0&&(s=d.pop())}let $=e.codePointAt(p),ee=J.charCount($);a+=e.substring(p,p+ee),p+=ee}if(g&&I!==null)throw new ke(Kv,I);let k=o?a:e;return t.length>0?`(?${t})${k}`:k}},Sy=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},El=class Nn{static CASE_INSENSITIVE=yt.CASE_INSENSITIVE;static DOTALL=yt.DOTALL;static MULTILINE=yt.MULTILINE;static DISABLE_UNICODE_GROUPS=yt.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=yt.LONGEST_MATCH;static LOOKBEHINDS=yt.LOOKBEHINDS;static quote(e){return J.quoteMeta(e)}static quoteReplacement(e,t=!1){return ey.quoteReplacement(e,t)}static translateRegExp(e){return $v.translate(e)}static compile(e,t=0){J.checkPattern(e),J.checkFlags(t),e=J.toText(e);let n=e;(t&Nn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Nn.DOTALL)!==0&&(n=`(?s)${n}`),(t&Nn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=q.PERL;(t&Nn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&Nn.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND);let i=new Nn(e,t);return i.re2Input=Uv.compileImpl(n,s,(t&Nn.LONGEST_MATCH)!==0),i}static matches(e,t){return Nn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Nn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return J.isByteArray(e)&&(e=Ms.utf8(e)),new ey(this,e)}test(e){return J.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=J.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e);return this.re2Input.executeEngine(t,0,q.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Sy(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:J.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Sy(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eo="13.5.0";function Xw(r){eo=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=new Dr("@firebase/firestore");function la(){return ai.logLevel}function z(r,...e){if(ai.logLevel<=Ae.DEBUG){let t=e.map(vm);ai.debug(`Firestore (${eo}): ${r}`,...t)}}function Xe(r,...e){if(ai.logLevel<=Ae.ERROR){let t=e.map(vm);ai.error(`Firestore (${eo}): ${r}`,...t)}}function hn(r,...e){if(ai.logLevel<=Ae.WARN){let t=e.map(vm);ai.warn(`Firestore (${eo}): ${r}`,...t)}}function vm(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ae(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,Zw(r,n,t)}function Zw(r,e,t){let n=`FIRESTORE (${eo}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Xe(n),new Error(n)}function Z(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||Zw(e,s,n)}function he(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jv(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Jv(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function _e(r,e){return r<e?-1:r>e?1:0}function fu(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return hf(s)===hf(i)?_e(s,i):hf(s)?1:-1}return _e(r.length,e.length)}var zv=55296,Wv=57343;function hf(r){let e=r.charCodeAt(0);return e>=zv&&e<=Wv}function ya(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function eI(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class r{constructor(e,t){this.comparator=e,this.root=t||Mn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Mn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Mn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new pa(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new pa(this.root,e,this.comparator,!1)}getReverseIterator(){return new pa(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new pa(this.root,e,this.comparator,!0)}},pa=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Mn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ae(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ae(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ae(27949);return e+(this.isRed()?0:1)}};Mn.EMPTY=null,Mn.RED=!0,Mn.BLACK=!1;Mn.EMPTY=new class{constructor(){this.size=0}get key(){throw ae(57766)}get value(){throw ae(16141)}get color(){throw ae(16727)}get left(){throw ae(29726)}get right(){throw ae(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Mn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le=class r{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new xl(this.data.getIterator())}getIteratorFrom(e){return new xl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},xl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function ra(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends Ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wa="__name__",Ll=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ae(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ae(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return _e(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):fu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Yn.fromString(e.substring(4,e.length-2))}},Se=class r extends Ll{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new Q(U.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},Qv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,nt=class ha extends Ll{construct(e,t,n){return new ha(e,t,n)}static isValidIdentifier(e){return Qv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ha.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===wa}static keyField(){return new ha([wa])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new Q(U.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new Q(U.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Q(U.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new Q(U.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ha(t)}static emptyPath(){return new ha([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var en=class r{constructor(e){this.fields=e,e.sort(nt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Le(nt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ya(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oi(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function ss(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function tI(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function nI(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ne=class r{constructor(e){this.path=e}static fromPath(e){return new r(Se.fromString(e))}static fromName(e){return new r(Se.fromString(e).popFirst(5))}static empty(){return new r(Se.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Se.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Se.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new Se(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rI(r,e,t){if(!t)throw new Q(U.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function sI(r,e,t,n){if(e===!0&&n===!0)throw new Q(U.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function jy(r){if(!ne.isDocumentKey(r))throw new Q(U.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function qy(r){if(ne.isDocumentKey(r))throw new Q(U.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function $u(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Ju(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ae(12329,{type:typeof r})}function Si(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new Q(U.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ju(r);throw new Q(U.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(r,e){let t={typeString:r};return e&&(t.value=e),t}function zu(r,e){if(!$u(r))throw new Q(U.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new Q(U.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ky=-62135596800,$y=1e6,He=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*$y);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new Q(U.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Ky)throw new Q(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/$y}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Q(U.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(zu(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Ky;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};He._jsonSchemaVersion="firestore/timestamp/1.0",He._jsonSchema={type:Ze("string",He._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fl=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ge=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Fl("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ge.EMPTY_BYTE_STRING=new Ge("");var Yv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function or(r){if(Z(!!r,39018),typeof r=="string"){let e=0,t=Yv.exec(r);if(Z(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:je(r.seconds),nanos:je(r.nanos)}}function je(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function _n(r){return typeof r=="string"?Ge.fromBase64String(r):Ge.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI="server_timestamp",aI="__type__",oI="__previous_value__",uI="__local_write_time__";function Yh(r){return(r?.mapValue?.fields||{})[aI]?.stringValue===iI}function Wu(r){let e=r.mapValue.fields[oI];return Yh(e)?Wu(e):e}function Ia(r){let e=or(r.mapValue.fields[uI].timestampValue);return new He(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yf=class{constructor(e,t,n,s,i,a,o,c,l,h,d,g,I){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=g,this.grpcFlowControlWindow=I}},Ml="(default)",Fr=class r{constructor(e,t){this.projectId=e,this.database=t||Ml}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Ml}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function cI(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new Q(U.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fr(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ye=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pt,ga,wf,Al,vl,nu;Ye.C=59,Ye.p=646456993,Ye.m=-646457032,Ye.M=0xccccccccccccd00,Ye.oe=0x8000000000000000n,Ye.H=2147483648,Ye.te=0x00000000ffffffffn,Ye._e=0xffffffff00000000n,Ye.N=Math.log(10)/Math.log(2),Ye.B=1/Math.log(2),Ye.q=2147483647,Ye.S=0xffffffffn,Ye.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Ye.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ve=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Ye.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ht(r,pt,"f",ga)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ht(r,pt,"f",ga)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ht(r,pt,"m",wf).call(r,this.u)+ht(r,pt,"m",wf).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Ye.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,ht(r,pt,"m",nu).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ht(r,pt,"m",Al).call(r,e,n);)t[s++]=ht(r,pt,"m",vl).call(r,e,n++);if(e[n]==="."){let c=++n;for(;ht(r,pt,"m",Al).call(r,e,n);)t[s++]=ht(r,pt,"m",vl).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;ht(r,pt,"m",Al).call(r,e,n);)if(c=10*c+ht(r,pt,"m",vl).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Ye.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};pt=Ve,wf=function(e){return e.toString(16).padStart(16,"0")},Al=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},vl=function(e,t){return e.codePointAt(t)-48},nu=function(e){return e+Ye.q},ga={value:Number(Ye.S)},Ve.he=new Ve(!1,0,0n,0n),Ve.Te=new Ve(!0,0,0n,0n),Ve.NaN=new Ve(!1,ht(Ve,pt,"f",ga),1n<<63n,0n),Ve.le=new Ve(!0,ht(Ve,pt,"f",ga),0n,0n),Ve.Ee=new Ve(!1,ht(Ve,pt,"f",ga),0n,0n),new Ve(!0,ht(Ve,pt,"m",nu).call(Ve,63),0n,0n),new Ve(!1,ht(Ve,pt,"m",nu).call(Ve,0),0n,0n),new Ve(!0,ht(Ve,pt,"m",nu).call(Ve,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ys=-1;function Xh(r){return r==null}function Da(r){return r===0&&1/r==-1/0}function lI(r){return typeof r=="number"&&Number.isInteger(r)&&!Da(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function hI(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zh="__type__",eB="__vector__",ui="value",Xv="server_timestamp",Sm="__min__",Qu="__max__",On="__regex__",Ta="pattern",ba="options",ci="__oid__",is="__int__",ur="__decimal128__",nr="__request_timestamp__",pu="seconds",gu="increment",Aa="__binary__",cr={nullValue:"NULL_VALUE"},Js={mapValue:{fields:{__type__:{stringValue:Qu}}}},BI={mapValue:{fields:{[Zh]:{stringValue:eB},[ui]:{arrayValue:{}}}}},Rm={mapValue:{fields:{[Sm]:{nullValue:"NULL_VALUE"}}}},Pm={mapValue:{fields:{[Qu]:{nullValue:"NULL_VALUE"}}}},dI={mapValue:{fields:{[ci]:{stringValue:""}}}},fI={mapValue:{fields:{[nr]:{mapValue:{fields:{[pu]:{integerValue:0},[gu]:{integerValue:0}}}}}}},pI={mapValue:{fields:{[On]:{mapValue:{fields:{[Ta]:{stringValue:""},[ba]:{stringValue:""}}}}}}},fe,un;(un=fe||(fe={})).Pe="regexValue",un.Ie="bsonObjectIdValue",un.Re="int32Value",un.Ae="decimal128Value",un.Ve="bsonTimestampValue",un.de="bsonBinaryValue",un.fe="minKeyValue",un.me="maxKeyValue",un.pe="maxValue",un.ge="vectorValue",un.ye="serverTimestampValue",un.we="regularMapValue";var Jy={[eB]:fe.ge,[Qu]:fe.pe,[Xv]:fe.ye},gI={[On]:fe.Pe,[ci]:fe.Ie,[is]:fe.Re,[ur]:fe.Ae,[nr]:fe.Ve,[Aa]:fe.de,[Sm]:fe.fe,[Qu]:fe.me},Zv=new Set(Object.values(gI)),Kt={booleanValue:!0},mt={booleanValue:!1};function rt(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ae(28295,{value:r});switch(Yu(r)){case fe.ye:return 6;case fe.pe:return 9007199254740991;case fe.ge:return 14;case fe.Pe:return 12;case fe.Ie:return 10;case fe.Re:case fe.Ae:return 3;case fe.Ve:return 5;case fe.de:return 8;case fe.fe:return 1;case fe.me:return 16;default:return 15}}function Bn(r,e,t){if(r===e)return!0;let n=rt(r);if(n!==rt(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return Ia(r).isEqual(Ia(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=or(i.timestampValue),c=or(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return _I(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return je(i.geoPointValue.latitude)===je(a.geoPointValue.latitude)&&je(i.geoPointValue.longitude)===je(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(dn(i)&&dn(a))return CI(i,a)===0;if("integerValue"in i&&"integerValue"in a||Mr(i)&&Mr(a))return Cu(i)===Cu(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=je(i.doubleValue),l=je(a.doubleValue);else{if(!o?.be)return!1;c=je(i.integerValue??i.doubleValue),l=je(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||Da(c)===Da(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return ya(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Bn(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(oi(c)!==oi(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!Bn(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return EI(r,e)===0;case 12:return yI(r,e)===0;case 10:return wI(r,e)===0;default:return ae(52216,{left:r})}}function mu(r,e){return(r.values||[]).find(t=>Bn(t,e))!==void 0}function Nt(r,e){if(r===e)return 0;let t=rt(r),n=rt(e);if(t!==n)return _e(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return _e(r.booleanValue,e.booleanValue);case 3:return Eu(r,e);case 4:return Wy(r.timestampValue,e.timestampValue);case 6:return Wy(Ia(r),Ia(e));case 7:return fu(r.stringValue,e.stringValue);case 8:return _I(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=_e(o[l],c[l]);if(h!==0)return h}return _e(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=_e(je(i.latitude),je(a.latitude));return o!==0?o:_e(je(i.longitude),je(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Qy(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[ui]?.arrayValue,h=c[ui]?.arrayValue,d=_e(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Qy(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Js.mapValue&&a===Js.mapValue)return 0;if(i===Js.mapValue)return 1;if(a===Js.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let g=fu(c[d],h[d]);if(g!==0)return g;let I=Nt(o[c[d]],l[h[d]]);if(I!==0)return I}return _e(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return EI(r,e);case 12:return yI(r,e);case 10:return wI(r,e);default:throw ae(23264,{ve:t})}}function Cu(r){let e;return e=Mr(r)?r.mapValue.fields[is].integerValue:r.integerValue||r.doubleValue,je(e)}function mI(r){return r.mapValue.fields[ur].stringValue}function Eu(r,e){if(dn(r)||dn(e))return CI(r,e);let t=Cu(r),n=Cu(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:_e(t,n)}function CI(r,e){let t=zy(r),n=zy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function zy(r){return dn(r)?Ve.fromString(mI(r)):Ve.fromNumber(Cu(r))}function Wy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return _e(r,e);let t=or(r),n=or(e),s=_e(t.seconds,n.seconds);return s!==0?s:_e(t.nanos,n.nanos)}function Qy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Nt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return _e(t.length,n.length)}function EI(r,e){let t=r.mapValue.fields?.[nr].mapValue?.fields?.[pu],n=e.mapValue.fields?.[nr].mapValue?.fields?.[pu],s=r.mapValue.fields?.[nr].mapValue?.fields?.[gu],i=e.mapValue.fields?.[nr].mapValue?.fields?.[gu],a=Eu(t,n);return a!==0?a:Eu(s,i)}function Yy(r){if("bytesValue"in r)return{subtype:0,bytes:_n(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Aa],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=_n(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Ge.fromUint8Array(a)}}function _I(r,e){let t=Yy(r),n=Yy(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function yI(r,e){let t=r.mapValue.fields,n=t?.[On]?.mapValue?.fields?.[Ta]?.stringValue??"",s=t?.[On]?.mapValue?.fields?.[ba]?.stringValue??"",i=e.mapValue.fields,a=i?.[On]?.mapValue?.fields?.[Ta]?.stringValue??"",o=i?.[On]?.mapValue?.fields?.[ba]?.stringValue??"",c=fu(n,a);return c!==0?c:_e(s,o)}function wI(r,e){return fu(r.mapValue.fields?.[ci]?.stringValue??"",e.mapValue.fields?.[ci]?.stringValue??"")}function va(r){return If(r)}function If(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=or(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return _n(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return ne.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=If(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${If(t.fields[a])}`;return s+"}"})(r.mapValue):ae(61005,{value:r})}function Vl(r){switch(rt(r)){case 0:case 2:return 4;case 3:return dn(r)?16:8;case 4:case 11:return 16;case 6:let e=Wu(r);return e?16+Vl(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?_n(r.bytesValue).approximateByteSize():Xy(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Vl(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Xy(r.mapValue);default:throw ae(13486,{value:r})}}function Xy(r){let e=0;return ss(r.fields,(t,n)=>{e+=t.length+Vl(n)}),e}function li(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function xn(r){return!!r&&"integerValue"in r}function Ln(r){return!!r&&"doubleValue"in r}function dn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return oi(e)===1&&e[ur]&&!!e[ur].stringValue}function Mr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return oi(e)===1&&e[is]?.integerValue!==void 0}function lr(r){return xn(r)||Ln(r)||!!r&&Mr(r)||!!r&&dn(r)}function Vr(r){return!!r&&"arrayValue"in r}function tn(r){return!!r&&"nullValue"in r}function Ct(r){return!(!Ln(r)||!isNaN(Number(r.doubleValue)))||!(!dn(r)||mI(r)!=="NaN")}function Xs(r){return!!r&&"mapValue"in r}function Yu(r){if(!r.mapValue?.fields)return fe.we;let e=r.mapValue.fields,t=e[Zh]?.stringValue;if(t&&Jy[t])return Jy[t];if(oi(e)===1){let n=Object.keys(e);return gI[n[0]]??fe.we}return fe.we}function Df(r){return(r?.mapValue?.fields||{})[Zh]?.stringValue===eB}function Tf(r){return(r?.mapValue?.fields||{})[ui]?.arrayValue}function su(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return ss(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=su(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=su(r.arrayValue.values[t]);return e}return{...r}}function eS(r){if("nullValue"in r)return cr;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return li(Fr.empty(),ne.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return ae(35942,{value:r});switch(Yu(r)){case fe.ge:return BI;case fe.Ie:return dI;case fe.Ve:return fI;case fe.de:return{bytesValue:""};case fe.Pe:return pI;case fe.Re:case fe.Ae:return{doubleValue:NaN};case fe.fe:return Rm;case fe.me:return Pm;default:return{mapValue:{}}}}function tS(r){if("nullValue"in r)return Rm;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return fI;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return li(Fr.empty(),ne.empty());if("referenceValue"in r)return dI;if("geoPointValue"in r)return pI;if("arrayValue"in r)return BI;if(!("mapValue"in r))return ae(61959,{value:r});switch(Yu(r)){case fe.ge:return{mapValue:{}};case fe.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case fe.Ve:return{stringValue:""};case fe.de:return li(Fr.empty(),ne.empty());case fe.Pe:return{arrayValue:{}};case fe.Re:case fe.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case fe.fe:return{booleanValue:!1};case fe.me:return Js;default:return Pm}}function Zy(r,e){let t=Nt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function ew(r,e){let t=Nt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var It=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Xs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=su(t)}setAll(e){let t=nt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=su(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());Xs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Bn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Xs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){ss(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(su(this.value))}};function II(r){let e=[];return ss(r.fields,(t,n)=>{let s=new nt([t]);if(Xs(n)&&!(function(a){return Zv.has(Yu(a))})(n)){let i=II(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new en(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nm(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Da(e)?"-0":e}}function ma(r){return{integerValue:""+r}}function tB(r,e,t){return lI(e)?ma(e):Nm(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sa=class{constructor(){this._=void 0}};function nS(r,e,t){return r instanceof hi?(function(s,i){let a={fields:{[aI]:{stringValue:iI},[uI]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Yh(i)&&(i=Wu(i)),i&&(a.fields[oI]=i),{mapValue:a}})(t,e):r instanceof Gr?TI(r,e):r instanceof Ur?bI(r,e):r instanceof Hr?(function(s,i){let a=DI(s,i),o=tw(a)+tw(s.De);return dn(a)||dn(s.De)?{mapValue:{fields:{[ur]:{stringValue:o.toString()}}}}:Mr(a)?Ln(s.De)?{doubleValue:o}:xn(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[is]:ma(o)}}}:xn(a)&&(xn(s.De)||Mr(s.De))?ma(o):Nm(s.serializer,o)})(r,e):r instanceof Bi?(function(s,i){return!lr(i)||Ct(s.De)?s.De:Ct(i)?i:Eu(s.De,i)<0?s.De:i})(r,e):r instanceof di?(function(s,i){return!lr(i)||Ct(s.De)?s.De:Ct(i)?i:Eu(s.De,i)>0?s.De:i})(r,e):void 0}function rS(r,e,t){return r instanceof Gr?TI(r,e):r instanceof Ur?bI(r,e):t}function DI(r,e){return r instanceof Hr?lr(e)?e:{integerValue:0}:null}var hi=class extends Sa{},Gr=class extends Sa{constructor(e){super(),this.elements=e}};function TI(r,e){let t=AI(e);for(let n of r.elements)t.some(s=>Bn(s,n))||t.push(n);return{arrayValue:{values:t}}}var Ur=class extends Sa{constructor(e){super(),this.elements=e}};function bI(r,e){let t=AI(e);for(let n of r.elements)t=t.filter(s=>!Bn(s,n));return{arrayValue:{values:t}}}var _u=class extends Sa{constructor(e,t){super(),this.serializer=e,this.De=t}},Hr=class extends _u{},Bi=class extends _u{},di=class extends _u{};function tw(r){return xn(r)?je(r.integerValue):Ln(r)?je(r.doubleValue):Mr(r)?je(r.mapValue.fields[is].integerValue):dn(r)?parseFloat(r.mapValue.fields[ur].stringValue):0}function AI(r){return Vr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bf=class{constructor(e,t){this.field=e,this.transform=t}};function sS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Gr&&s instanceof Gr||n instanceof Ur&&s instanceof Ur?ya(n.elements,s.elements,Bn):n instanceof Hr&&s instanceof Hr||n instanceof Bi&&s instanceof Bi||n instanceof di&&s instanceof di?Bn(n.De,s.De):n instanceof hi&&s instanceof hi})(r.transform,e.transform)}var Af=class{constructor(e,t){this.version=e,this.transformResults=t}},qt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Sl(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Ra=class{};function vI(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new fi(r.key,qt.none()):new jr(r.key,r.data,qt.none());{let t=r.data,n=It.empty(),s=new Le(nt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new yn(r.key,n,new en(s.toArray()),qt.none())}}function iS(r,e,t){r instanceof jr?(function(s,i,a){let o=s.value.clone(),c=rw(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof yn?(function(s,i,a){if(!Sl(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=rw(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(SI(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function iu(r,e,t,n){return r instanceof jr?(function(i,a,o,c){if(!Sl(i.precondition,a))return o;let l=i.value.clone(),h=sw(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof yn?(function(i,a,o,c){if(!Sl(i.precondition,a))return o;let l=sw(i.fieldTransforms,c,a),h=a.data;return h.setAll(SI(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return Sl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function aS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=DI(n.transform,s||null);i!=null&&(t===null&&(t=It.empty()),t.set(n.field,i))}return t||null}function nw(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ya(n,s,(i,a)=>sS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var jr=class extends Ra{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},yn=class extends Ra{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function SI(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function rw(r,e,t){let n=new Map;Z(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,rS(a,o,t[s]))}return n}function sw(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,nS(i,a,e))}return n}var fi=class extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Gl=class extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hr=class{constructor(e,t){this.position=e,this.inclusive=t}};function iw(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=ne.comparator(ne.fromName(a.referenceValue),t.key):n=Nt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function aw(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Bn(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ul=class{},ve=class r extends Ul{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Rf(e,t,n):t==="array-contains"?new kf(e,n):t==="in"?new Hl(e,n):t==="not-in"?new Of(e,n):t==="array-contains-any"?new xf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Pf(e,n):new Nf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Nt(t,this.value)):t!==null&&rt(this.value)===rt(t)&&this.matchesComparison(Nt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ae(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Oe=class r extends Ul{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return Pa(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function Pa(r){return r.op==="and"}function vf(r){return r.op==="or"}function km(r){return RI(r)&&Pa(r)}function RI(r){for(let e of r.filters)if(e instanceof Oe)return!1;return!0}function Sf(r){if(r instanceof ve)return r.field.canonicalString()+r.op.toString()+va(r.value);if(km(r))return r.filters.map(e=>Sf(e)).join(",");{let e=r.filters.map(t=>Sf(t)).join(",");return`${r.op}(${e})`}}function PI(r,e){return r instanceof ve?(function(n,s){return s instanceof ve&&n.op===s.op&&n.field.isEqual(s.field)&&Bn(n.value,s.value)})(r,e):r instanceof Oe?(function(n,s){return s instanceof Oe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&PI(a,s.filters[o]),!0):!1})(r,e):void ae(19439)}function NI(r,e){let t=r.filters.concat(e);return Oe.create(t,r.op)}function kI(r){return r instanceof ve?(function(t){return`${t.field.canonicalString()} ${t.op} ${va(t.value)}`})(r):r instanceof Oe?(function(t){return t.op.toString()+" {"+t.getFilters().map(kI).join(" ,")+"}"})(r):"Filter"}var Rf=class extends ve{constructor(e,t,n){super(e,t,n),this.key=ne.fromName(n.referenceValue)}matches(e){let t=ne.comparator(e.key,this.key);return this.matchesComparison(t)}},Pf=class extends ve{constructor(e,t){super(e,"in",t),this.keys=OI("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Nf=class extends ve{constructor(e,t){super(e,"not-in",t),this.keys=OI("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function OI(r,e){return(e.arrayValue?.values||[]).map(t=>ne.fromName(t.referenceValue))}var kf=class extends ve{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Vr(t)&&mu(t.arrayValue,this.value)}},Hl=class extends ve{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&mu(this.value.arrayValue,t)}},Of=class extends ve{constructor(e,t){super(e,"not-in",t)}matches(e){if(mu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!mu(this.value.arrayValue,t)}},xf=class extends ve{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Vr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>mu(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pi=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function oS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ge=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new He(0,0))}static max(){return new r(new He(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,ge.min(),ge.min(),ge.min(),It.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ge.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ge.min(),ge.min(),It.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ge.min(),ge.min(),It.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ge.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Na=-1,gi=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function Lf(r){return r.fields.find(e=>e.kind===2)}function Gs(r){return r.fields.filter(e=>e.kind!==2)}gi.UNKNOWN_ID=-1;var Zs=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var ka=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,fn.min())}};function xI(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ge.fromTimestamp(n===1e9?new He(t+1,0):new He(t,n));return new fn(s,ne.empty(),e)}function LI(r){return new fn(r.readTime,r.key,Na)}var fn=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ge.min(),ne.empty(),Na)}static max(){return new r(ge.max(),ne.empty(),Na)}};function Om(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=ne.comparator(r.documentKey,e.documentKey),t!==0?t:_e(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ff=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function Mf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Ff(r,e,t,n,s,i,a)}function jl(r){let e=he(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Sf(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Xh(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>va(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>va(n)).join(",")),e.Me=t}return e.Me}function xm(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!oS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!PI(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!aw(r.startAt,e.startAt)&&aw(r.endAt,e.endAt)}function er(r){return!!r.isCorePipeline}function Lm(r){return!!r.path&&ne.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ql(r,e){return r.filters.filter(t=>t instanceof ve&&t.field.isEqual(e))}function ow(r,e,t){let n=cr,s=!0;for(let i of ql(r,e)){let a=cr,o=!0;switch(i.op){case"<":case"<=":a=eS(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Rm}Zy({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];Zy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function uw(r,e,t){let n=Js,s=!0;for(let i of ql(r,e)){let a=Js,o=!0;switch(i.op){case">=":case">":a=tS(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Pm}ew({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];ew({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function FI(r,e,t,n,s,i,a,o){return new mi(r,e,t,n,s,i,a,o)}function to(r){return new mi(r)}function cw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function uS(r){return ne.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Fm(r){return r.collectionGroup!==null}function Ca(r){let e=he(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Le(nt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new pi(i,n))}),t.has(nt.keyField().canonicalString())||e.Ne.push(new pi(nt.keyField(),n))}return e.Ne}function nn(r){let e=he(r);return e.Be||(e.Be=cS(e,Ca(r))),e.Be}function cS(r,e){if(r.limitType==="F")return Mf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new pi(s.field,i)});let t=r.endAt?new hr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new hr(r.startAt.position,r.startAt.inclusive):null;return Mf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function nB(r,e){let t=r.filters.concat([e]);return new mi(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Kl(r,e,t){return new mi(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function lS(r,e){return xm(nn(r),nn(e))&&r.limitType===e.limitType}function au(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>kI(s)).join(", ")}]`),Xh(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>va(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>va(s)).join(",")),`Target(${n})`})(nn(r))}; limitType=${r.limitType})`}function rB(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):ne.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of Ca(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=iw(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,Ca(n),s)||n.endAt&&!(function(a,o,c){let l=iw(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,Ca(n),s))})(r,e)}function Mm(r){return(e,t)=>{let n=!1;for(let s of Ca(r)){let i=hS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function hS(r,e,t){let n=r.field.isKeyField()?ne.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?Nt(c,l):ae(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ae(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et,Pe;function BS(r){switch(r){case U.OK:return ae(64938);case U.CANCELLED:case U.UNKNOWN:case U.DEADLINE_EXCEEDED:case U.RESOURCE_EXHAUSTED:case U.INTERNAL:case U.UNAVAILABLE:case U.UNAUTHENTICATED:return!1;case U.INVALID_ARGUMENT:case U.NOT_FOUND:case U.ALREADY_EXISTS:case U.PERMISSION_DENIED:case U.FAILED_PRECONDITION:case U.ABORTED:case U.OUT_OF_RANGE:case U.UNIMPLEMENTED:case U.DATA_LOSS:return!0;default:return ae(15467,{code:r})}}function MI(r){if(r===void 0)return Xe("GRPC error has no .code"),U.UNKNOWN;switch(r){case et.OK:return U.OK;case et.CANCELLED:return U.CANCELLED;case et.UNKNOWN:return U.UNKNOWN;case et.DEADLINE_EXCEEDED:return U.DEADLINE_EXCEEDED;case et.RESOURCE_EXHAUSTED:return U.RESOURCE_EXHAUSTED;case et.INTERNAL:return U.INTERNAL;case et.UNAVAILABLE:return U.UNAVAILABLE;case et.UNAUTHENTICATED:return U.UNAUTHENTICATED;case et.INVALID_ARGUMENT:return U.INVALID_ARGUMENT;case et.NOT_FOUND:return U.NOT_FOUND;case et.ALREADY_EXISTS:return U.ALREADY_EXISTS;case et.PERMISSION_DENIED:return U.PERMISSION_DENIED;case et.FAILED_PRECONDITION:return U.FAILED_PRECONDITION;case et.ABORTED:return U.ABORTED;case et.OUT_OF_RANGE:return U.OUT_OF_RANGE;case et.UNIMPLEMENTED:return U.UNIMPLEMENTED;case et.DATA_LOSS:return U.DATA_LOSS;default:return ae(39323,{code:r})}}(Pe=et||(et={}))[Pe.OK=0]="OK",Pe[Pe.CANCELLED=1]="CANCELLED",Pe[Pe.UNKNOWN=2]="UNKNOWN",Pe[Pe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Pe[Pe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Pe[Pe.NOT_FOUND=5]="NOT_FOUND",Pe[Pe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Pe[Pe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Pe[Pe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Pe[Pe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Pe[Pe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Pe[Pe.ABORTED=10]="ABORTED",Pe[Pe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Pe[Pe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Pe[Pe.INTERNAL=13]="INTERNAL",Pe[Pe.UNAVAILABLE=14]="UNAVAILABLE",Pe[Pe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ss(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return nI(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dS=new qe(ne.comparator);function at(){return dS}var VI=new qe(ne.comparator);function Hs(...r){let e=VI;for(let t of r)e=e.insert(t.key,t);return e}function GI(r){let e=VI;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function cn(){return ou()}function UI(){return ou()}function ou(){return new wn(r=>r.toString(),(r,e)=>r.isEqual(e))}var fS=new qe(ne.comparator),pS=new Le(ne.comparator);function Ie(...r){let e=pS;for(let t of r)e=e.add(t);return e}var gS=new Le(_e);function Vm(){return gS}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mS=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CS(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ES=new Yn([4294967295,4294967295],0);function lw(r){let e=CS().encode(r),t=new qd;return t.update(e),new Uint8Array(t.digest())}function hw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Yn([t,n],0),new Yn([s,i],0)]}var Gf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new zs(`Invalid padding: ${t}`);if(n<0)throw new zs(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new zs(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new zs(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Yn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Yn.fromNumber(n)));return s.compare(ES)===1&&(s=new Yn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=lw(e),[n,s]=hw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=lw(e),[n,s]=hw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},zs=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oa=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,yu.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ge.min(),s,new qe(_e),at(),at(),Ie())}},yu=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Ie(),Ie(),Ie())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ea=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},$l=class{constructor(e,t){this.targetId=e,this.Ge=t}},Jl=class{constructor(e,t,n=Ge.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},zl=class{constructor(e){this.targetId=e,this.je=0,this.ze=Bw(),this.He=Ge.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=Ie(),t=Ie(),n=Ie();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ae(38017,{changeType:i})}}),new yu(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=Bw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Z(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},Yo="WatchChangeAggregator",Uf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=at(),this.Et=_l(),this.ht=at(),this.Tt=_l(),this.Pt=new qe(_e)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ae(56790,{state:e.state})}else z(Yo,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return er(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Lm(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new ne(er(i)?Se.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Dt.newNoDocument(a,ge.min()))}else Z(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}mS?.o((function(h,d,g,I,p){let k={localCacheCount:h,existenceFilterCount:d.count,databaseId:g.database,projectId:g.projectId},x=d.unchangedNames;return x&&(k.bloomFilter={applied:p===0,hashCount:x?.hashCount??0,bitmapLength:x?.bits?.bitmap?.length??0,padding:x?.bits?.padding??0,mightContain:$=>I?.mightContain($)??!1}),k})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=_n(n).toUint8Array()}catch(c){if(c instanceof Fl)return hn("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Gf(a,s,i)}catch(c){return hn(c instanceof zs?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=er(o.target)?Se.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new ne(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Dt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=Ie();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Oa(e,t,this.Pt,this.lt,this.ht,n);return this.lt=at(),this.Et=_l(),this.ht=at(),this.Tt=_l(),this.Pt=new qe(_e),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void z(Yo,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),er(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(er(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):z(Yo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(z(Yo,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new zl(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Le(_e),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Le(_e),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||z(Yo,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new zl(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function _l(){return new qe(ne.comparator)}function Bw(){return new qe(ne.comparator)}var _S={asc:"ASCENDING",desc:"DESCENDING"},yS={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},wS={and:"AND",or:"OR"},Hf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function jf(r,e){return r.useProto3Json||Xh(e)?e:{value:e}}function ei(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Gm(r){let e=or(r);return new He(e.seconds,e.nanos)}function qf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Rl(r,e){return ei(r,e.toTimestamp())}function Lt(r){return Z(!!r,49232),ge.fromTimestamp(Gm(r))}function Um(r,e){return Kf(r,e).canonicalString()}function Kf(r,e){let t=(function(s){return new Se(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function HI(r){let e=Se.fromString(r);return Z(XI(e),10190,{key:e.toString()}),e}function wu(r,e){return Um(r.databaseId,e.path)}function ti(r,e){let t=HI(e);if(t.get(1)!==r.databaseId.projectId)throw new Q(U.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new Q(U.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new ne(KI(t))}function jI(r,e){return Um(r.databaseId,e)}function qI(r){let e=HI(r);return e.length===4?Se.emptyPath():KI(e)}function $f(r){return new Se(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function KI(r){return Z(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function dw(r,e,t){return{name:wu(r,e),fields:t.value.mapValue.fields}}function IS(r,e,t){let n=ti(r,e.name),s=Lt(e.updateTime),i=e.createTime?Lt(e.createTime):ge.min(),a=new It({mapValue:{fields:e.fields}}),o=Dt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function DS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ae(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(Z(h===void 0||typeof h=="string",58123),Ge.fromBase64String(h||"")):(Z(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ge.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?U.UNKNOWN:MI(l.code);return new Q(h,l.message||"")})(a);t=new Jl(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=ti(r,n.document.name),i=Lt(n.document.updateTime),a=n.document.createTime?Lt(n.document.createTime):ge.min(),o=new It({mapValue:{fields:n.document.fields}}),c=Dt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new Ea(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=ti(r,n.document),i=n.readTime?Lt(n.readTime):ge.min(),a=Dt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new Ea([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=ti(r,n.document),i=n.removedTargetIds||[];t=new Ea([],i,s,null)}else{if(!("filter"in e))return ae(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Vf(s,i),o=n.targetId;t=new $l(o,a)}}return t}function Wl(r,e){let t;if(e instanceof jr)t={update:dw(r,e.key,e.value)};else if(e instanceof fi)t={delete:wu(r,e.key)};else if(e instanceof yn)t={update:dw(r,e.key,e.data),updateMask:RS(e.fieldMask)};else{if(!(e instanceof Gl))return ae(16599,{Lt:e.type});t={verify:wu(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof hi)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Gr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Ur)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Hr)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof Bi)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof di)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw ae(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Rl(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ae(27497)})(r,e.precondition)),t}function Jf(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?qt.updateTime(Lt(i.updateTime)):i.exists!==void 0?qt.exists(i.exists):qt.none()})(e.currentDocument):qt.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)Z(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new hi;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new Gr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new Ur(h)}else"increment"in o?c=new Hr(a,o.increment):"minimum"in o?c=new Bi(a,o.minimum):"maximum"in o?c=new di(a,o.maximum):ae(16584,{proto:o});let l=nt.fromServerFormat(o.fieldPath);return new bf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=ti(r,e.update.name),i=new It({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new en(l.map(h=>nt.fromServerFormat(h)))})(e.updateMask);return new yn(s,i,a,t,n)}return new jr(s,i,t,n)}if(e.delete){let s=ti(r,e.delete);return new fi(s,t)}if(e.verify){let s=ti(r,e.verify);return new Gl(s,t)}return ae(1463,{proto:e})}function TS(r,e){return r&&r.length>0?(Z(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Lt(s.updateTime):Lt(i);return a.isEqual(ge.min())&&(a=Lt(i)),new Af(a,s.transformResults||[])})(t,e))):[]}function $I(r,e){return{documents:[jI(r,e.path)]}}function JI(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=jI(r,s);let i=(function(l){if(l.length!==0)return YI(Oe.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(g){return{field:Ba(g.field),direction:AS(g.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=jf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function zI(r){let e=qI(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){Z(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let g=QI(d);return g instanceof Oe&&km(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(g=>(function(p){return new pi(da(p.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(g))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let g;return g=typeof d=="object"?d.value:d,Xh(g)?null:g})(t.limit));let c=null;t.startAt&&(c=(function(d){let g=!!d.before,I=d.values||[];return new hr(I,g)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let g=!d.before,I=d.values||[];return new hr(I,g)})(t.endAt)),FI(e,s,a,i,o,"F",c,l)}function bS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ae(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function WI(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function QI(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=da(t.unaryFilter.field);return ve.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=da(t.unaryFilter.field);return ve.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=da(t.unaryFilter.field);return ve.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=da(t.unaryFilter.field);return ve.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ae(61313);default:return ae(60726)}})(r):r.fieldFilter!==void 0?(function(t){return ve.create(da(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ae(58110);default:return ae(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Oe.create(t.compositeFilter.filters.map(n=>QI(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ae(1026)}})(t.compositeFilter.op))})(r):ae(30097,{filter:r})}function AS(r){return _S[r]}function vS(r){return yS[r]}function SS(r){return wS[r]}function Ba(r){return{fieldPath:r.canonicalString()}}function da(r){return nt.fromServerFormat(r.fieldPath)}function YI(r){return r instanceof ve?(function(t){if(t.op==="=="){if(Ct(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NAN"}};if(tn(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ct(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NOT_NAN"}};if(tn(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ba(t.field),op:vS(t.op),value:t.value}}})(r):r instanceof Oe?(function(t){let n=t.getFilters().map(s=>YI(s));return n.length===1?n[0]:{compositeFilter:{op:SS(t.op),filters:n}}})(r):ae(54877,{filter:r})}function RS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function XI(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function ZI(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Iu(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function Ql(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sB(r){return new Hf(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var La=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Q(U.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Ge.fromBase64String(e),t)}catch(n){throw new Q(U.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Ge.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(zu(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Vn._jsonSchemaVersion="firestore/bytes/1.0",Vn._jsonSchema={type:Ze("string",Vn._jsonSchemaVersion),bytes:Ze("string"),subtype:{...Ze("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fa=class{constructor(e){this.stringValue=e,this.value=Ve.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ci=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(U.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new nt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function eD(){return new Ci(wa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rr=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(U.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(U.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(zu(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};rr._jsonSchemaVersion="firestore/geoPoint/1.0",rr._jsonSchema={type:Ze("string",rr._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Va=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ei=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Ei.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _i=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};_i.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};gt.UNAUTHENTICATED=new gt(null),gt.GOOGLE_CREDENTIALS=new gt("google-credentials-uid"),gt.FIRST_PARTY=new gt("first-party-uid"),gt.MOCK_USER=new gt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ln=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zf=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Yl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(gt.UNAUTHENTICATED))}shutdown(){}};var Xl=class{constructor(e){this.Qt=e,this.currentUser=gt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Z(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new ln;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new ln,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ln)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Z(typeof n.accessToken=="string",31837,{Gt:n}),new zf(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return Z(e===null||typeof e=="string",2055,{jt:e}),new gt(e)}},Wf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=gt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Qf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Wf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(gt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Zl=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},eh=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Yt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Z(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return z("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,z("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Zl(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Z(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Zl(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function tD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yf=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fw="ConnectivityMonitor",th=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){z(fw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){z(fw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=null;function Xf(){return yl===null?yl=(function(){return 268435456+Math.round(2147483648*Math.random())})():yl++,"0x"+yl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bf="RestConnection",PS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Zf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Ml?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=Xf(),o=this.An(e,t.toUriEncodedString());z(Bf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=ws(l);return this.dn(e,o,c,n,h).then(d=>(z(Bf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw hn(Bf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+eo})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=PS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ep=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var St="WebChannelConnection",Xo=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},nh=class r extends Zf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=zd();Xo(e,Jd.STAT_EVENT,t=>{t.stat===cl.PROXY?z(St,"STAT_EVENT: detected buffering proxy"):t.stat===cl.NOPROXY&&z(St,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=Xf();return new Promise((o,c)=>{let l=new Kd;l.setWithCredentials(!0),l.listenOnce($d.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Ko.NO_ERROR:let d=l.getResponseJson();z(St,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case Ko.TIMEOUT:z(St,`RPC '${e}' ${a} timed out`),c(new Q(U.DEADLINE_EXCEEDED,"Request time out"));break;case Ko.HTTP_ERROR:let g=l.getStatus();if(z(St,`RPC '${e}' ${a} failed with status:`,g,"response text:",l.getResponseText()),g>0){let I=l.getResponseJson();Array.isArray(I)&&(I=I[0]);let p=I?.error;if(p&&p.status&&p.message){let k=(function($){let ee=$.toLowerCase().replace(/_/g,"-");return Object.values(U).indexOf(ee)>=0?ee:U.UNKNOWN})(p.status);c(new Q(k,p.message))}else c(new Q(U.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new Q(U.UNAVAILABLE,"Connection failed."));break;default:ae(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{z(St,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);z(St,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=Xf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");z(St,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,g=!1,I=new ep({mn:p=>{g?z(St,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(z(St,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),z(St,`RPC '${e}' stream ${s} sending:`,p),h.send(p))},pn:()=>h.close()});return Xo(h,Zi.EventType.OPEN,()=>{g||(z(St,`RPC '${e}' stream ${s} transport opened.`),I.Dn())}),Xo(h,Zi.EventType.CLOSE,()=>{g||(g=!0,z(St,`RPC '${e}' stream ${s} transport closed`),I.Fn(),this.qn(h))}),Xo(h,Zi.EventType.ERROR,p=>{g||(g=!0,hn(St,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),I.Fn(new Q(U.UNAVAILABLE,"The operation could not be completed")))}),Xo(h,Zi.EventType.MESSAGE,p=>{if(!g){let k=p.data[0];Z(!!k,16349);let x=k,$=x?.error||x[0]?.error;if($){z(St,`RPC '${e}' stream ${s} received error:`,$);let ee=$.status,W=(function(ce){let R=et[ce];if(R!==void 0)return MI(R)})(ee),de=$.message;ee==="NOT_FOUND"&&de.includes("database")&&de.includes("does not exist")&&de.includes(this.databaseId.database)&&hn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),W===void 0&&(W=U.INTERNAL,de="Unknown error status: "+ee+" with message "+$.message),g=!0,I.Fn(new Q(W,de)),h.close()}else z(St,`RPC '${e}' stream ${s} received:`,k),I.On(k)}}),r.Nn(),setTimeout(()=>{I.Cn()},0),I}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Wd()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NS(r){return new nh(r)}nh.Bn=!1;var rh=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&z("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pw="PersistentStream",sh=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new rh(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===U.RESOURCE_EXHAUSTED?(Xe(t.toString()),Xe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===U.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new Q(U.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return z(pw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(z(pw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},tp=class extends sh{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=DS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ge.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?ge.min():a.readTime?Lt(a.readTime):ge.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=$f(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=er(c)?{pipelineQuery:WI(i,c)}:Lm(c)?{documents:$I(i,c)}:{query:JI(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=qf(i,a.resumeToken);let l=jf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(ge.min())>0){o.readTime=ei(i,a.snapshotVersion.toTimestamp());let l=jf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=bS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=$f(this.serializer),t.removeTarget=e,this.Pr(t)}},np=class extends sh{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return Z(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Z(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){Z(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=TS(e.writeResults,e.commitTime),n=Lt(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=$f(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Wl(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rp=class{},sp=class extends rp{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new Q(U.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Kf(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(U.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Kf(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(U.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function kS(r,e,t,n){return new sp(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OS="ComponentProvider",gw=new Map;function xS(r,e,t,n,s){return new yf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,tD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mw={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},nD=41943040,jt=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};jt.DEFAULT_COLLECTION_PERCENTILE=10,jt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,jt.DEFAULT=new jt(nD,jt.DEFAULT_COLLECTION_PERCENTILE,jt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),jt.DISABLED=new jt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Rt.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",ih=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function as(r){if(r.code!==U.FAILED_PRECONDITION||r.message!==rD)throw r;z("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ae(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt="SimpleDb",ah=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new ni(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new ln,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new ni(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=Hm(n.target.error);this.$r.reject(new ni(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(z(Zt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new ap(t)}},qr=class r{static delete(e){return z(Zt,"Removing database:",e),js(jB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Dc())return!1;if(r.Qr())return!0;let e=Qe(),t=r.qr(e),n=0<t&&t<10,s=sD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(Qe())===12.2&&Xe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(z(Zt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new ni(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new Q(U.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new Q(U.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new ni(e,a))},s.onupgradeneeded=i=>{z(Zt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{z(Zt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=ah.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),F.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(z(Zt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function sD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var ip=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return js(this.Yr.delete())}},ni=class extends Q{constructor(e,t){super(U.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function os(r){return r.name==="IndexedDbTransactionError"}var ap=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(z(Zt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(z(Zt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),js(n)}add(e){return z(Zt,"ADD",this.store.name,e,e),js(this.store.add(e))}get(e){return js(this.store.get(e)).next(t=>(t===void 0&&(t=null),z(Zt,"GET",this.store.name,e,t),t))}delete(e){return z(Zt,"DELETE",this.store.name,e),js(this.store.delete(e))}count(){return z(Zt,"COUNT",this.store.name),js(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new F((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new F((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){z(Zt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new F((n,s)=>{t.onerror=i=>{let a=Hm(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new F((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new ip(o),l=t(o.primaryKey,o.value,c);if(l instanceof F){let h=l.catch(d=>(c.done(),F.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>F.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function js(r){return new F((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=Hm(n.target.error);t(s)}})}var Cw=!1;function Hm(r){let e=qr.qr(Qe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new Q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Cw||(Cw=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ew="LruGarbageCollector",iD=1048576;function _w([r,e],[t,n]){let s=_e(r,t);return s===0?_e(e,n):s}var op=class{constructor(e){this.ui=e,this.buffer=new Le(_w),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();_w(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},oh=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){z(Ew,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){os(t)?z(Ew,"Ignoring IndexedDB error during garbage collection: ",t):await as(t)}await this.Ti(3e5)})}},up=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return F.resolve(Rt.Lr);let n=new op(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(z("LruGarbageCollector","Garbage collection skipped; disabled"),F.resolve(mw)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),mw):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),la()<=Ae.DEBUG&&z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),F.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function aD(r,e){return new up(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LS="firestore.googleapis.com",yw=!0,uh=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(U.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=LS,this.ssl=yw}else this.host=e.host,this.ssl=e.ssl??yw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=nD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<iD)throw new Q(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(sI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=tD(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Q(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Q(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Q(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Q(U.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},jm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new uh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(U.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(U.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new uh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Yl;switch(n.type){case"firstParty":return new Qf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Q(U.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=gw.get(t);n&&(z(OS,"Removing Datastore"),gw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yi=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},ot=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new sr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(zu(t,r._jsonSchema))return new r(e,n||null,new ne(Se.fromString(t.referencePath)))}};ot._jsonSchemaVersion="firestore/documentReference/1.0",ot._jsonSchema={type:Ze("string",ot._jsonSchemaVersion),referencePath:Ze("string")};var sr=class r extends yi{constructor(e,t,n){super(e,t,to(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ot(this.firestore,null,new ne(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Xu(r,e,...t){if(r=Je(r),rI("collection","path",e),r instanceof jm){let n=Se.fromString(e,...t);return qy(n),new sr(r,null,n)}{if(!(r instanceof ot||r instanceof sr))throw new Q(U.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return qy(n),new sr(r.firestore,null,n)}}function Ri(r,e,...t){if(r=Je(r),arguments.length===1&&(e=_a.newId()),rI("doc","path",e),r instanceof jm){let n=Se.fromString(e,...t);return jy(n),new ot(r,null,new ne(n))}{if(!(r instanceof ot||r instanceof sr))throw new Q(U.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return jy(n),new ot(r.firestore,r instanceof sr?r.converter:null,new ne(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ga=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(zu(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new Q(U.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};rn._jsonSchemaVersion="firestore/vectorValue/1.0",rn._jsonSchema={type:Ze("string",rn._jsonSchemaVersion),vectorValues:Ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FS=/^__.*__$/,cp=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new yn(e,this.data,this.fieldMask,t,this.fieldTransforms):new jr(e,this.data,t,this.fieldTransforms)}},ch=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new yn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function oD(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ae(40011,{dataSource:r})}}var lp=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return hh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(oD(this.dataSource)&&FS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},hp=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||sB(e)}createContext(e,t,n,s=!1){return new lp({dataSource:e,methodName:t,targetDoc:n,path:nt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function qm(r){let e=r._freezeSettings(),t=sB(r._databaseId);return new hp(r._databaseId,!!e.ignoreUndefinedProperties,t)}function uD(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Km("Data must be an object, but it was:",a,n);let o=BD(n,a),c,l;if(i.merge)c=new en(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let g=Br(e,d,t);if(!a.contains(g))throw new Q(U.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);pD(h,g)||h.push(g)}c=new en(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new cp(new It(o),c,l)}var lh=class r extends Ma{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function cD(r,e,t,n){let s=r.createContext(1,e,t);Km("Data must be an object, but it was:",s,n);let i=[],a=It.empty();ss(n,(c,l)=>{let h=$m(e,c,t);l=Je(l);let d=s.childContextForFieldPath(h);if(l instanceof lh)i.push(h);else{let g=Kr(l,d);g!=null&&(i.push(h),a.set(h,g))}});let o=new en(i);return new ch(a,o,s.fieldTransforms)}function lD(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[Br(e,n,t)],c=[s];if(i.length%2!=0)throw new Q(U.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)o.push(Br(e,i[g])),c.push(i[g+1]);let l=[],h=It.empty();for(let g=o.length-1;g>=0;--g)if(!pD(l,o[g])){let I=o[g],p=c[g];p=Je(p);let k=a.childContextForFieldPath(I);if(p instanceof lh)l.push(I);else{let x=Kr(p,k);x!=null&&(l.push(I),h.set(I,x))}}let d=new en(l);return new ch(h,d,a.fieldTransforms)}function hD(r,e,t,n=!1){return Kr(t,r.createContext(n?4:3,e))}function Kr(r,e,t){if(fD(r=Je(r)))return Km("Unsupported field value:",e,r),BD(r,e);if(r instanceof Ma)return(function(s,i){if(!oD(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=Kr(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=Je(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return tB(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=He.fromDate(s);return{timestampValue:ei(i.serializer,o)}}if(s instanceof He){let o=new He(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ei(i.serializer,o)}}if(dD(s)){let o=He.fromInstant(s),c=new He(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:ei(i.serializer,c)}}if(s instanceof rr)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Vn)return s.subtype===0?{bytesValue:qf(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Aa]:{bytesValue:qf(c,Ge.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof ot){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Um(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof rn)return(function(c,l){let h=c instanceof rn?c.toArray():c;return{mapValue:{fields:{[Zh]:{stringValue:eB},[ui]:{arrayValue:{values:h.map(g=>{if(typeof g!="number")throw l.createError("VectorValues must only contain numeric values.");return Nm(l.serializer,g)})}}}}}})(s,i);if(s instanceof Ga)return(function(c){return{mapValue:{fields:{[On]:{mapValue:{fields:{[Ta]:{stringValue:c.pattern},[ba]:{stringValue:c.options}}}}}}}})(s);if(s instanceof xa)return(function(c){return{mapValue:{fields:{[ci]:{stringValue:c.value}}}}})(s);if(s instanceof Va)return(function(c){return{mapValue:{fields:{[is]:ma(c.value)}}}})(s);if(s instanceof Fa)return(function(c){return{mapValue:{fields:{[ur]:{stringValue:c.stringValue}}}}})(s);if(s instanceof La)return(function(c){return{mapValue:{fields:{[nr]:{mapValue:{fields:{[pu]:ma(c.seconds),[gu]:ma(c.increment)}}}}}}})(s);if(s instanceof _i)return(function(){return{mapValue:{fields:{[Sm]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Ei)return(function(){return{mapValue:{fields:{[Qu]:{nullValue:"NULL_VALUE"}}}}})();if(ZI(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Ju(s)}`)})(r,e)}function BD(r,e){let t={};return nI(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ss(r,(n,s)=>{let i=Kr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function dD(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function fD(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof He||r instanceof rr||r instanceof Vn||r instanceof ot||r instanceof Ma||r instanceof rn||r instanceof _i||r instanceof Ei||r instanceof Va||r instanceof Fa||r instanceof Ga||r instanceof xa||r instanceof La||dD(r)||ZI(r))}function Km(r,e,t){if(!fD(t)||!$u(t)){let n=Ju(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Br(r,e,t){if((e=Je(e))instanceof Ci)return e._internalPath;if(typeof e=="string")return $m(r,e);throw hh("Field path arguments must be of type string or ",r,!1,void 0,t)}var MS=new RegExp("[~\\*/\\[\\]]");function $m(r,e,t){if(e.search(MS)>=0)throw hh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Ci(...e.split("."))._internalPath}catch{throw hh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function hh(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new Q(U.INVALID_ARGUMENT,o+r+c)}function pD(r,e){return r.some(t=>t.isEqual(e))}function VS(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=It.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&$u(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=Kr(a,t)??void 0),o&&n.set(nt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(tI(n,(a,o)=>[nt.fromServerFormat(o),a!==void 0?Kr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!$u(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function gD(r){return new rn(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function te(r){let e;return r instanceof Gn?r:(e=$u(r)?jS(r):r instanceof Array?qS(r):mD(r,void 0),e)}function df(r){if(r instanceof Gn)return r;if(r instanceof rn)return Du(r);if(Array.isArray(r))return Du(gD(r));throw new Error("Unsupported value: "+typeof r)}function iB(r){return hI(r)?US(r):te(r)}var Gn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new j("add",[this,te(e)],"add")}asBoolean(){if(this instanceof Jr)return this;if(this instanceof wi)return new dh(this);if(this instanceof $r)return new fp(this);if(this instanceof j)return new Bh(this);throw new Q("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new j("subtract",[this,te(e)],"subtract")}multiply(e){return new j("multiply",[this,te(e)],"multiply")}divide(e){return new j("divide",[this,te(e)],"divide")}mod(e){return new j("mod",[this,te(e)],"mod")}equal(e){return new j("equal",[this,te(e)],"equal").asBoolean()}notEqual(e){return new j("not_equal",[this,te(e)],"notEqual").asBoolean()}lessThan(e){return new j("less_than",[this,te(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new j("less_than_or_equal",[this,te(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new j("greater_than",[this,te(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new j("greater_than_or_equal",[this,te(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>te(s));return new j("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new j("array_contains",[this,te(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Ws(e.map(te),"arrayContainsAll"):e;return new j("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Ws(e.map(te),"arrayContainsAny"):e;return new j("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new j("array_reverse",[this])}arrayLength(){return new j("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Ws(e.map(te),"equalAny"):e;return new j("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Ws(e.map(te),"notEqualAny"):e;return new j("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new j("exists",[this],"exists").asBoolean()}charLength(){return new j("char_length",[this],"charLength")}like(e){return new j("like",[this,te(e)],"like").asBoolean()}regexContains(e){return new j("regex_contains",[this,te(e)],"regexContains").asBoolean()}regexFind(e){return new j("regex_find",[this,te(e)],"regexFind")}regexFindAll(e){return new j("regex_find_all",[this,te(e)],"regexFindAll")}regexMatch(e){return new j("regex_match",[this,te(e)],"regexMatch").asBoolean()}stringContains(e){return new j("string_contains",[this,te(e)],"stringContains").asBoolean()}startsWith(e){return new j("starts_with",[this,te(e)],"startsWith").asBoolean()}endsWith(e){return new j("ends_with",[this,te(e)],"endsWith").asBoolean()}toLower(){return new j("to_lower",[this],"toLower")}toUpper(){return new j("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(te(e)),new j("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(te(e)),new j("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(te(e)),new j("rtrim",t,"rtrim")}type(){return new j("type",[this])}isType(e){return new j("is_type",[this,Du(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(te);return new j("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new j("string_index_of",[this,te(e)],"stringIndexOf")}stringRepeat(e){return new j("string_repeat",[this,te(e)],"stringRepeat")}stringReplaceAll(e,t){return new j("string_replace_all",[this,te(e),te(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new j("string_replace_one",[this,te(e),te(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(te);return new j("concat",[this,...n],"concat")}reverse(){return new j("reverse",[this],"reverse")}arrayFilter(e,t){return new j("array_filter",[this,te(e),t],"arrayFilter")}arrayTransform(e,t){return new j("array_transform",[this,te(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new j("array_transform",[this,te(e),te(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,te(e)];return t!==void 0&&n.push(te(t)),new j("array_slice",n,"arraySlice")}arrayFirst(){return new j("array_first",[this],"arrayFirst")}arrayFirstN(e){return new j("array_first_n",[this,te(e)],"arrayFirstN")}arrayLast(){return new j("array_last",[this],"arrayLast")}arrayLastN(e){return new j("array_last_n",[this,te(e)],"arrayLastN")}arrayMaximum(){return new j("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new j("maximum_n",[this,te(e)],"arrayMaximumN")}arrayMinimum(){return new j("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new j("minimum_n",[this,te(e)],"arrayMinimumN")}arrayIndexOf(e){return new j("array_index_of",[this,te(e),te("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new j("array_index_of",[this,te(e),te("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new j("array_index_of_all",[this,te(e)],"arrayIndexOfAll")}byteLength(){return new j("byte_length",[this],"byteLength")}ceil(){return new j("ceil",[this])}floor(){return new j("floor",[this])}abs(){return new j("abs",[this])}exp(){return new j("exp",[this])}mapGet(e){return new j("map_get",[this,Du(e)],"mapGet")}mapSet(e,t,...n){let s=[this,te(e),te(t),...n.map(te)];return new j("map_set",s,"mapSet")}mapKeys(){return new j("map_keys",[this],"mapKeys")}mapValues(){return new j("map_values",[this],"mapValues")}mapEntries(){return new j("map_entries",[this],"mapEntries")}getField(e){return new j("get_field",[this,te(e)],"get_field")}count(){return Xt._create("count",[this],"count")}sum(){return Xt._create("sum",[this],"sum")}average(){return Xt._create("average",[this],"average")}minimum(){return Xt._create("minimum",[this],"minimum")}maximum(){return Xt._create("maximum",[this],"maximum")}first(){return Xt._create("first",[this],"first")}last(){return Xt._create("last",[this],"last")}arrayAgg(){return Xt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Xt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Xt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new j("maximum",[this,...n.map(te)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new j("minimum",[this,...n.map(te)],"minimum")}vectorLength(){return new j("vector_length",[this],"vectorLength")}cosineDistance(e){return new j("cosine_distance",[this,df(e)],"cosineDistance")}dotProduct(e){return new j("dot_product",[this,df(e)],"dotProduct")}euclideanDistance(e){return new j("euclidean_distance",[this,df(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new j("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new j("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new j("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new j("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new j("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new j("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new j("timestamp_add",[this,te(e),te(t)],"timestampAdd")}timestampSubtract(e,t){return new j("timestamp_subtract",[this,te(e),te(t)],"timestampSubtract")}timestampDiff(e,t){return new j("timestamp_diff",[this,iB(e),te(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,te(e)];return t&&n.push(te(t)),new j("timestamp_extract",n,"timestampExtract")}documentId(){return new j("document_id",[this],"documentId")}parent(){return new j("parent",[this],"parent")}substring(e,t){let n=te(e);return new j("substring",t===void 0?[this,n]:[this,n,te(t)],"substring")}arrayGet(e){return new j("array_get",[this,te(e)],"arrayGet")}isError(){return new j("is_error",[this],"isError").asBoolean()}ifError(e){let t=new j("if_error",[this,te(e)],"ifError");return e instanceof Jr?t.asBoolean():t}isAbsent(){return new j("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new j("map_remove",[this,te(e)],"mapRemove")}mapMerge(e,...t){let n=te(e),s=t.map(te);return new j("map_merge",[this,n,...s],"mapMerge")}pow(e){return new j("pow",[this,te(e)])}trunc(e){return e===void 0?new j("trunc",[this]):new j("trunc",[this,te(e)],"trunc")}round(e){return e===void 0?new j("round",[this]):new j("round",[this,te(e)],"round")}collectionId(){return new j("collection_id",[this])}length(){return new j("length",[this])}ln(){return new j("ln",[this])}sqrt(){return new j("sqrt",[this])}stringReverse(){return new j("string_reverse",[this])}ifAbsent(e){return new j("if_absent",[this,te(e)],"ifAbsent")}ifNull(e){return new j("if_null",[this,te(e)],"ifNull")}coalesce(e,...t){return new j("coalesce",[this,te(e),...t.map(te)],"coalesce")}join(e){return new j("join",[this,te(e)],"join")}log10(){return new j("log10",[this])}arraySum(){return new j("sum",[this])}split(e){return new j("split",[this,te(e)])}timestampTruncate(e,t){let n=[this,te(e)];return t&&n.push(te(t)),new j("timestamp_trunc",n)}ascending(){return KS(this)}descending(){return $S(this)}as(e){return new dp(this,e,"as")}},Xt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new Bp(this,e,"as")}over(e){return new gp(this.name,this.params,new pp(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},Bp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},dp=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Ws=class extends Gn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},$r=class extends Gn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new j("geo_distance",[this,te(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function US(r){return HS(r,"field")}function HS(r,e){return new $r(typeof r=="string"?wa===r?eD()._internalPath:Br("field",r):r._internalPath,e)}var wi=class r extends Gn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return Z(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,GS(this._protoValue)||(this._protoValue=Kr(this.value,e))}};function Du(r,e){return mD(r,"constant")}function mD(r,e){let t=new wi(r,e);return typeof r=="boolean"?new dh(t):t}var j=class extends Gn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new kt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Jr=class r extends Gn{get _methodName(){return this._expr._methodName}countIf(){return Xt._create("count_if",[this],"countIf")}not(){return new j("not",[this],"not").asBoolean()}conditional(e,t){return new j("conditional",[this,e,t],"conditional")}ifError(e){let t=te(e),n=new j("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Bh=class extends Jr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},dh=class extends Jr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},fp=class extends Jr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function jS(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Du(n)),t.push(te(s))}return new j("map",t,"map")}function qS(r){return(function(t,n){return new j("array",t.map(s=>te(s)),n)})(r,"array")}function KS(r){return new Tu(iB(r),"ascending","ascending")}function $S(r){return new Tu(iB(r),"descending","descending")}var Tu=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ql(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function ff(r){return r instanceof Gn}var pp=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(iB),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(ff(t.preceding)&&t.preceding._readUserData(e),ff(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=Ql(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return tB(e,t);if(hI(t))return Ql(t);if(ff(t))return t._toProto(e);throw new Q("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},gp=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new mp(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},mp=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ft=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},fh=class extends Ft{get _name(){return"add_fields"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Iu(e,this.fields)]}}_readUserData(e){super._readUserData(e),Wr(this.fields,e)}};var ph=class extends Ft{get _name(){return"aggregate"}get _optionsUtil(){return new kt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Iu(e,this.accumulators),Iu(e,this.groups)]}}_readUserData(e){super._readUserData(e),Wr(this.groups,e),Wr(this.accumulators,e)}},gh=class extends Ft{get _name(){return"distinct"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Iu(e,this.groups)]}}_readUserData(e){super._readUserData(e),Wr(this.groups,e)}},Ii=class extends Ft{get _name(){return"collection"}get _optionsUtil(){return new kt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=JS(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Di=class extends Ft{get _name(){return"collection_group"}get _optionsUtil(){return new kt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Ua=class extends Ft{get _name(){return"database"}get _optionsUtil(){return new kt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ha=class extends Ft{get _name(){return"documents"}get _optionsUtil(){return new kt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new Q(U.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new Q(U.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var ja=class extends Ft{get _name(){return"where"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Wr(this.condition,e)}};var zr=class extends Ft{get _name(){return"limit"}get _optionsUtil(){return new kt({})}constructor(e,t){Z(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[tB(e,this.limit)]}}},mh=class extends Ft{get _name(){return"offset"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[tB(e,this.offset)]}}},Cp=class extends Ft{get _name(){return"select"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Iu(e,this.selections)]}}_readUserData(e){super._readUserData(e),Wr(this.selections,e)}},qa=class extends Ft{get _name(){return"sort"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Wr(this.orderings,e)}};var Ep=class r extends Ft{get _name(){return"replace_with"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ql(r.Si)]}}_readUserData(e){super._readUserData(e),Wr(this.map,e)}};Ep.Si="full_replace";function JS(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function Wr(r,e){return VS(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var wt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return Zu(this)}getPipelineCollectionGroup(){return Jm(this)}getPipelineCollectionId(){return CD(this)}getPipelineDocuments(){return Ch(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==gh.name&&s._name!==ph.name||(n="keyless"),s._name===Cp.name&&n==="exact"&&(n="augmented"),s._name===fh.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return ir(this)}};function ir(r){let e=r.stages[0];return e instanceof Ii||e instanceof Di||e instanceof Ua||e instanceof Ha?e._name:"unknown"}function Zu(r){if(ir(r)==="collection")return r.stages[0].gi}function Jm(r){if(ir(r)==="collection_group")return r.stages[0].collectionId}function CD(r){switch(ir(r)){case"collection":return Se.fromString(Zu(r)).lastSegment();case"collection_group":return Jm(r);default:return}}function Ch(r){if(ir(r)==="documents")return r.stages[0].yi}var O=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",cr)}static newValue(e){return tn(e)?new r("NULL",cr):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):xn(e)?new r("INT",e):Ln(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Vr(e)?new r("ARRAY",e):Df(e)?new r("VECTOR",e):Xs(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function uu(r){if(!r.Li())return r.value}function ED(r){return r instanceof Jr?r._expr:r}function Ce(r){if((r=ED(r))instanceof $r)return new _p(r);if(r instanceof wi)return new yp(r);if(r instanceof Ws)return new wp(r);if(r instanceof j){if(r.name==="add")return new Ip(r);if(r.name==="subtract")return new Dp(r);if(r.name==="multiply")return new Tp(r);if(r.name==="divide")return new bp(r);if(r.name==="mod")return new Ap(r);if(r.name==="and")return new vp(r);if(r.name==="equal")return new Up(r);if(r.name==="not_equal")return new Hp(r);if(r.name==="less_than")return new jp(r);if(r.name==="less_than_or_equal")return new qp(r);if(r.name==="greater_than")return new Kp(r);if(r.name==="greater_than_or_equal")return new $p(r);if(r.name==="array_concat")return new Jp(r);if(r.name==="array_reverse")return new zp(r);if(r.name==="array_contains")return new Wp(r);if(r.name==="array_contains_all")return new Qp(r);if(r.name==="array_contains_any")return new Yp(r);if(r.name==="array_length")return new Xp(r);if(r.name==="array_element")return new Zp(r);if(r.name==="equal_any")return new Eh(r);if(r.name==="not_equal_any")return new Pp(r);if(r.name==="is_nan")return new Np(r);if(r.name==="is_not_nan")return new kp(r);if(r.name==="is_null")return new Op(r);if(r.name==="is_not_null")return new xp(r);if(r.name==="is_error")return new Lp(r);if(r.name==="exists")return new Fp(r);if(r.name==="not")return new Ka(r);if(r.name==="or")return new Sp(r);if(r.name==="xor")return new Rp(r);if(r.name==="conditional")return new Mp(r);if(r.name==="maximum")return new Vp(r);if(r.name==="minimum")return new Gp(r);if(r.name==="reverse")return new eg(r);if(r.name==="replace_first")return new tg(r);if(r.name==="replace_all")return new ng(r);if(r.name==="char_length")return new rg(r);if(r.name==="byte_length")return new sg(r);if(r.name==="like")return new ig(r);if(r.name==="regex_contains")return new ag(r);if(r.name==="regex_match")return new og(r);if(r.name==="string_contains")return new ug(r);if(r.name==="starts_with")return new cg(r);if(r.name==="ends_with")return new lg(r);if(r.name==="to_lower")return new hg(r);if(r.name==="to_upper")return new Bg(r);if(r.name==="trim")return new dg(r);if(r.name==="string_concat")return new fg(r);if(r.name==="map_get")return new pg(r);if(r.name==="cosine_distance")return new gg(r);if(r.name==="dot_product")return new mg(r);if(r.name==="euclidean_distance")return new Cg(r);if(r.name==="vector_length")return new Eg(r);if(r.name==="unix_micros_to_timestamp")return new _g(r);if(r.name==="timestamp_to_unix_micros")return new Ig(r);if(r.name==="unix_millis_to_timestamp")return new yg(r);if(r.name==="timestamp_to_unix_millis")return new Dg(r);if(r.name==="unix_seconds_to_timestamp")return new wg(r);if(r.name==="timestamp_to_unix_seconds")return new Tg(r);if(r.name==="timestamp_add")return new bg(r);if(r.name==="timestamp_subtract")return new Ag(r)}throw new Error(`Unknown Expr : ${r}`)}var _p=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===wa)return O.newValue({referenceValue:wu(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return O.newValue({timestampValue:Rl(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return O.newValue({timestampValue:Rl(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Yh(n)?O.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Rl(i.serializer,ge.fromTimestamp(Ia(a)))};if(i.serverTimestampBehavior==="previous"){let o=Wu(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):O.newValue(n):O.Ni()}},yp=class{constructor(e){this.expr=e}evaluate(e,t){return O.newValue(this.expr._getValue())}},wp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>Ce(s).evaluate(e,t));return n.some(s=>s.Li())?O.Mi():O.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function Tt(r){return Ln(r)?Number(r.doubleValue):Number(r.integerValue)}function Un(r){return BigInt(r.integerValue)}var zS=BigInt("0x7fffffffffffffff"),WS=-BigInt("0x8000000000000000"),Ti=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length>=2,24778);let n=Ce(this.expr.params[0]).evaluate(e,t),s=Ce(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=Ce(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return O.Mi();if(e.$i()||t.$i())return O.Bi();let n=e.value,s=t.value;if(!Ln(n)&&!xn(n)||!Ln(s)&&!xn(s))return O.Mi();if(Ln(n)||Ln(s)){let i=this.ki(n,s);return i?O.newValue(i):O.Mi()}if(xn(n)&&xn(s)){let i=this.Qi(n,s);return i===void 0?O.Mi():typeof i=="number"?O.newValue({doubleValue:i}):i<WS||i>zS?O.Mi():O.newValue({integerValue:`${i}`})}return O.Mi()}};function dr(r,e){return rt(r)!==rt(e)?"TYPE_MISMATCH":Ct(r)||Ct(e)?"NOT_EQ":tn(r)&&tn(e)?"EQ":tn(r)||tn(e)?"NULL":Vr(r)&&Vr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(dr(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ae(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):Df(r)&&Df(e)||Xs(r)&&Xs(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(oi(i)!==oi(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(dr(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Bn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Ip=class extends Ti{Qi(e,t){return Un(e)+Un(t)}ki(e,t){return{doubleValue:Tt(e)+Tt(t)}}},Dp=class extends Ti{constructor(e){super(e),this.expr=e}Qi(e,t){return Un(e)-Un(t)}ki(e,t){return{doubleValue:Tt(e)-Tt(t)}}},Tp=class extends Ti{constructor(e){super(e),this.expr=e}Qi(e,t){return Un(e)*Un(t)}ki(e,t){return{doubleValue:Tt(e)*Tt(t)}}},bp=class extends Ti{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Un(t);if(n!==BigInt(0))return Un(e)/n}ki(e,t){let n=Tt(t);return n===0?{doubleValue:Da(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Tt(e)/n}}},Ap=class extends Ti{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Un(t);if(n!==BigInt(0))return Un(e)%n}ki(e,t){let n=Tt(t);if(n!==0)return{doubleValue:Tt(e)%n}}},vp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=Ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return O.newValue(mt);break;case"NULL":s=!0;break;default:n=!0}}return n?O.Mi():s?O.Bi():O.newValue(Kt)}},Ka=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,9634);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return O.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return O.Bi();default:return O.Mi()}}},Sp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=Ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return O.newValue(Kt);break;case"NULL":s=!0;break;default:n=!0}}return n?O.Mi():s?O.Bi():O.newValue(mt)}},Rp=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=Ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return O.Mi()}}return s?O.Bi():O.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Eh=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,55094);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return O.Mi()}if(n)return O.Bi();for(let a of i.value?.arrayValue?.values??[])switch(tn(s.value)&&tn(a)?"EQ":dr(s.value,a)){case"EQ":return O.newValue(Kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(44608,{value:s.value,candidate:a})}return n?O.Bi():O.newValue(mt)}},Pp=class{constructor(e){this.expr=e}evaluate(e,t){return new Ka(new j("not",[new j("equal_any",this.expr.params)])).evaluate(e,t)}},Np=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,23322);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return O.newValue(mt);case"DOUBLE":return O.newValue({booleanValue:isNaN(Tt(n.value))});case"NULL":return O.Bi();default:return O.Mi()}}},kp=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,50406),new Ka(new j("not",[new j("is_nan",this.expr.params)])).evaluate(e,t)}},Op=class{constructor(e){this.expr=e}evaluate(e,t){switch(Z(this.expr.params.length===1,23123),Ce(this.expr.params[0]).evaluate(e,t).type){case"NULL":return O.newValue(Kt);case"UNSET":case"ERROR":return O.Mi();default:return O.newValue(mt)}}},xp=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,23167),new Ka(new j("not",[new j("is_null",this.expr.params)])).evaluate(e,t)}},Lp=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,5228),Ce(this.expr.params[0]).evaluate(e,t).type==="ERROR"?O.newValue(Kt):O.newValue(mt)}},Fp=class{constructor(e){this.expr=e}evaluate(e,t){switch(Z(this.expr.params.length===1,6877),Ce(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return O.Mi();case"UNSET":return O.newValue(mt);default:return O.newValue(Kt)}}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===3,11706);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?Ce(this.expr.params[1]).evaluate(e,t):Ce(this.expr.params[2]).evaluate(e,t);case"NULL":return Ce(this.expr.params[2]).evaluate(e,t);default:return O.Mi()}}},Vp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>Ce(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Nt(i.value,s.value)>0?i:s}return s===void 0?O.Bi():s}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>Ce(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Nt(i.value,s.value)<0?i:s}return s===void 0?O.Bi():s}},Qr=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return O.Mi()}let s=Ce(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return O.Mi()}return this.Wi(n,s)}},Up=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return O.newValue(Kt);if(e.$i()||t.$i()||Ct(e.value)||Ct(t.value)||rt(e.value)!==rt(t.value))return O.newValue(mt);switch(dr(e.value,t.value)){case"EQ":return O.newValue(Kt);case"NOT_EQ":return O.newValue(mt);case"NULL":return O.Bi();default:ae(44615,{left:e,right:t})}}},Hp=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(dr(e.value,t.value)){case"EQ":return O.newValue(mt);case"NOT_EQ":case"TYPE_MISMATCH":return O.newValue(Kt);case"NULL":return O.Bi();default:ae(44614,{left:e,right:t})}}},jp=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||Ct(e.value)||Ct(t.value)?O.newValue(mt):O.newValue({booleanValue:Nt(e.value,t.value)<0})}},qp=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||Ct(e.value)||Ct(t.value)?O.newValue(mt):dr(e.value,t.value)==="EQ"?O.newValue(Kt):O.newValue({booleanValue:Nt(e.value,t.value)<0})}},Kp=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||Ct(e.value)||Ct(t.value)?O.newValue(mt):O.newValue({booleanValue:Nt(e.value,t.value)>0})}},$p=class extends Qr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||Ct(e.value)||Ct(t.value)?O.newValue(mt):dr(e.value,t.value)==="EQ"?O.newValue(Kt):O.newValue({booleanValue:Nt(e.value,t.value)>0})}},Jp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},zp=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,216);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return O.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return O.newValue({arrayValue:{values:[...s].reverse()}})}default:return O.Mi()}}},Wp=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===2,52884),new Eh(new j("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Qp=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,1392);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return O.Mi()}if(n)return O.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(tn(c)&&tn(h)?"EQ":dr(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(44613,{value:h,search:c})}if(l)break}if(!l)return O.newValue(mt)}return O.newValue(Kt)}},Yp=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,2680);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return O.Mi()}if(n)return O.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(tn(c)&&tn(l)?"EQ":dr(c,l)){case"EQ":return O.newValue(Kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(60403,{value:c,search:l})}return n?O.Bi():O.newValue(mt)}},Xp=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,38605);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return O.Bi();case"ARRAY":return O.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return O.Mi()}}},Zp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},eg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,1508);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return O.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Ge.fromBase64String(s).toUint8Array();return i.reverse(),O.newValue({bytesValue:Ge.fromUint8Array(i).toBase64()})}return O.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return O.newValue({stringValue:a.join("")})}default:return O.Mi()}}},tg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ng=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},rg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,19400);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return O.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?O.Mi():O.newValue({integerValue:s})}default:return O.Mi()}}},sg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,8486);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?O.newValue({integerValue:Ge.fromBase64String(s).toUint8Array().length}):O.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?O.Mi():O.newValue({integerValue:s})}case"NULL":return O.Bi();default:return O.Mi()}}},Yr=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return O.Mi()}return n?O.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},ig=class extends Yr{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=El.compile(n);return O.newValue({booleanValue:s.matches(e)})}catch(n){return hn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),O.Mi()}}},ag=class extends Yr{Gi(e,t){try{let n=El.compile(t);return O.newValue({booleanValue:n.test(e)})}catch{return hn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),O.Mi()}}},og=class extends Yr{Gi(e,t){try{return O.newValue({booleanValue:El.compile(t).matches(e)})}catch{return hn(`Invalid regex pattern found in regex_match: ${t}, returning error`),O.Mi()}}},ug=class extends Yr{Gi(e,t){return O.newValue({booleanValue:e.includes(t)})}},cg=class extends Yr{Gi(e,t){return O.newValue({booleanValue:e.startsWith(t)})}},lg=class extends Yr{Gi(e,t){return O.newValue({booleanValue:e.endsWith(t)})}},hg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,29079);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return O.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return O.Bi();default:return O.Mi()}}},Bg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,60487);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return O.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return O.Bi();default:return O.Mi()}}},dg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,28544);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return O.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return O.Bi();default:return O.Mi()}}},fg=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>Ce(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return O.Mi()}return i?O.Bi():O.newValue({stringValue:s})}},pg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,4483);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return O.Ni();case"MAP":break;default:return O.Mi()}let s=Ce(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return O.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?O.Ni():O.newValue(i)}},bu=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return O.Mi()}if(n)return O.Bi();let a=Tf(s.value),o=Tf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return O.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?O.Mi():O.newValue({doubleValue:c})}},gg=class extends bu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!lr(n[l])||!lr(s[l]))return;let h=Tt(n[l]),d=Tt(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},mg=class extends bu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!lr(n[a])||!lr(s[a]))return;i+=Tt(n[a])*Tt(s[a])}return i}},Cg=class extends bu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!lr(n[a])||!lr(s[a]))return;let o=Tt(n[a]),c=Tt(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},Eg=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,39044);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Tf(n.value);return O.newValue({integerValue:s?.values?.length??0})}case"NULL":return O.Bi();default:return O.Mi()}}},Au=BigInt(-62135596800),vu=BigInt(253402300799),_h=BigInt(1e3),xr=BigInt(1e6),QS=Au*_h,YS=vu*_h+BigInt(999),XS=Au*xr,ZS=vu*xr+BigInt(999999);function zm(r){return r>=XS&&r<=ZS}function _D(r){return r>=Au&&r<=vu}function Su(r,e){let t=BigInt(r);return!(t<Au||t>vu)&&!(e<0||e>=1e9)&&(t!==Au||e===0)&&!(t===vu&&e>999999999)}function yD(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Wm(r){return BigInt(r.seconds)*xr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Ru=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return O.Bi();default:return O.Mi()}}},_g=class extends Ru{toTimestamp(e){if(!zm(e))return O.Mi();let t=Number(e/xr),n=Number(e%xr*BigInt(1e3)),s=yD(t,n);return t=s.seconds,n=s.nanos,Su(t,n)?O.newValue({timestampValue:{seconds:t,nanos:n}}):O.Mi()}},yg=class extends Ru{toTimestamp(e){if(!(function(a){return a>=QS&&a<=YS})(e))return O.Mi();let t=Number(e/_h),n=Number(e%_h*BigInt(1e6)),s=yD(t,n);return t=s.seconds,n=s.nanos,Su(t,n)?O.newValue({timestampValue:{seconds:t,nanos:n}}):O.Mi()}},wg=class extends Ru{toTimestamp(e){if(!_D(e))return O.Mi();let t=Number(e);return O.newValue({timestampValue:{seconds:t,nanos:0}})}},Pu=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=Ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return O.Bi();default:return O.Mi()}let s=Gm(n.value.timestampValue);return Su(s.seconds,s.nanoseconds)?this.zi(s):O.Mi()}},Ig=class extends Pu{zi(e){let t=Wm(e);return zm(t)?O.newValue({integerValue:`${t.toString()}`}):O.Mi()}},Dg=class extends Pu{zi(e){let t=Wm(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?O.newValue({integerValue:n.toString()}):O.newValue({integerValue:(n-BigInt(1)).toString()})}},Tg=class extends Pu{zi(e){let t=BigInt(e.seconds);return _D(t)?O.newValue({integerValue:t.toString()}):O.Mi()}},yh=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=Ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return O.Mi()}let i=Ce(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(ee){switch(ee){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return O.Mi();break;case"NULL":n=!0;break;default:return O.Mi()}let o=Ce(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return O.Mi()}if(n)return O.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return O.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return O.Mi()}catch($){return hn(`Error during timestamp arithmetic: ${$}`),O.Mi()}let h=Gm(s.value.timestampValue);if(!Su(h.seconds,h.nanoseconds))return O.Mi();let d=Wm(h),g=this.Ji(d,l);if(!zm(g))return O.Mi();let I=Number(g/xr),p=g%xr,k=Number((p<0?p+xr:p)*BigInt(1e3)),x=p<0?I-1:I;return Su(x,k)?O.newValue({timestampValue:{seconds:x,nanos:k}}):O.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},bg=class extends yh{Ji(e,t){return e+t}},Ag=class extends yh{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nu(r){if((r=ED(r))instanceof $r)return`fld(${r.fieldName})`;if(r instanceof wi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof ot?`ref(${t.path})`:t instanceof rn?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof j)return`fn(${r.name},[${r.params.map(Nu).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Nu).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function eR(r){if(r instanceof fh)return`${r._name}(${wl(r.fields)})`;if(r instanceof ph){let e=`${r._name}(${wl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${wl(r.groups)})`),e}if(r instanceof gh)return`${r._name}(${wl(r.groups)})`;if(r instanceof Ii)return`${r._name}(${r.gi})`;if(r instanceof Di)return`${r._name}(${r.collectionId})`;if(r instanceof Ua)return`${r._name}()`;if(r instanceof Ha)return`${r._name}(${r.yi.sort()})`;if(r instanceof ja)return`${r._name}(${Nu(r.condition)})`;if(r instanceof zr)return`${r._name}(${r.limit})`;if(r instanceof qa)return`${r._name}(${(function(t){return t.map(n=>`${Nu(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function wl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Nu(t)}`).join(",")}`}function ar(r){return r.stages.map(e=>eR(e)).join("|")}function wD(r,e){return ar(r)===ar(e)}function We(r){return r instanceof wt}function ww(r){return We(r)?ar(r):au(r)}function ID(r){return We(r)?ar(r):(function(t){return`${jl(nn(t))}|lt:${t.limitType}`})(r)}function aB(r,e){return r instanceof wt&&e instanceof wt?wD(r,e):!(r instanceof wt&&!(e instanceof wt)||!(r instanceof wt)&&e instanceof wt)&&lS(r,e)}function oB(r){return er(r)?ar(r):jl(r)}function Qm(r,e){return r instanceof wt&&e instanceof wt?wD(r,e):!(r instanceof wt&&!(e instanceof wt)||!(r instanceof wt)&&e instanceof wt)&&xm(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ku=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&iS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=iu(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=iu(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=UI();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=vI(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(ge.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ie())}isEqual(e){return this.batchId===e.batchId&&ya(this.mutations,e.mutations,(t,n)=>nw(t,n))&&ya(this.baseMutations,e.baseMutations,(t,n)=>nw(t,n))}},vg=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){Z(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return fS})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wh="";function Pt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Iw(e)),e=tR(r.get(t),e);return Iw(e)}function tR(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case wh:t+="";break;default:t+=i}}return t}function Iw(r){return r+wh+""}function Fn(r){let e=r.length;if(Z(e>=2,64408,{path:r}),e===2)return Z(r.charAt(0)===wh&&r.charAt(1)==="",56145,{path:r}),Se.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(wh,i);switch((a<0||a>t)&&ae(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:ae(61167,{path:r})}i=a+2}return new Se(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Us="remoteDocuments",ec="owner",sa="owner",Ou="mutationQueues",nR="userId",En="mutations",Dw="batchId",Qs="userMutationsIndex",Tw=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pl(r,e){return[r,Pt(e)]}function DD(r,e,t){return[r,Pt(e),t]}var rR={},$a="documentMutations",Ih="remoteDocumentsV14",sR=["prefixPath","collectionGroup","readTime","documentId"],Nl="documentKeyIndex",iR=["prefixPath","collectionGroup","documentId"],TD="collectionGroupIndex",aR=["collectionGroup","readTime","prefixPath","documentId"],xu="remoteDocumentGlobal",Sg="remoteDocumentGlobalKey",Ja="targets",bD="queryTargetsIndex",oR=["canonicalId","targetId"],za="targetDocuments",uR=["targetId","path"],Ym="documentTargetsIndex",cR=["path","targetId"],Dh="targetGlobalKey",ri="targetGlobal",Lu="collectionParents",lR=["collectionId","parent"],Wa="clientMetadata",hR="clientId",uB="bundles",BR="bundleId",cB="namedQueries",dR="name",Xm="indexConfiguration",fR="indexId",Rg="collectionGroupIndex",pR="collectionGroup",cu="indexState",gR=["indexId","uid"],AD="sequenceNumberIndex",mR=["uid","sequenceNumber"],lu="indexEntries",CR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],vD="documentKeyIndex",ER=["indexId","uid","orderedDocumentKey"],lB="documentOverlays",_R=["userId","collectionPath","documentId"],Pg="collectionPathOverlayIndex",yR=["userId","collectionPath","largestBatchId"],SD="collectionGroupOverlayIndex",wR=["userId","collectionGroup","largestBatchId"],Zm="globals",IR="name",RD=[Ou,En,$a,Us,Ja,ec,ri,za,Wa,xu,Lu,uB,cB],DR=[...RD,lB],PD=[Ou,En,$a,Ih,Ja,ec,ri,za,Wa,xu,Lu,uB,cB,lB],ND=PD,eC=[...ND,Xm,cu,lu],TR=eC,kD=[...eC,Zm],bR=kD;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OD(r,e,t){let n=r.store(En),s=r.store($a),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,g)=>(o++,g.delete()));i.push(c.next(()=>{Z(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=DD(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return F.waitFor(i).next(()=>l)}function Th(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw ae(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu=class extends ih{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function ut(r,e){let t=he(r);return qr.Kr(t.Xi,e)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mu=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bi=class r{constructor(e,t,n,s,i=ge.min(),a=ge.min(),o=Ge.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bh=class{constructor(e){this.es=e}};function AR(r,e){let t;if(e.document)t=IS(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=ne.fromSegments(e.noDocument.path),s=vi(e.noDocument.readTime);t=Dt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return ae(56709);{let n=ne.fromSegments(e.unknownDocument.path),s=vi(e.unknownDocument.version);t=Dt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new He(s[0],s[1]);return ge.fromTimestamp(i)})(e.readTime)),t}function bw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Ah(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:wu(i,a.key),fields:a.data.value.mapValue.fields,updateTime:ei(i,a.version.toTimestamp()),createTime:ei(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Ai(e.version)};else{if(!e.isUnknownDocument())return ae(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Ai(e.version)}}return n}function Ah(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Ai(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function vi(r){let e=new He(r.seconds,r.nanoseconds);return ge.fromTimestamp(e)}function qs(r,e){let t=(e.baseMutations||[]).map(i=>Jf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>Jf(r.es,i)),s=He.fromMillis(e.localWriteTimeMs);return new ku(e.batchId,s,t,n)}function ru(r,e){let t=vi(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?vi(e.lastLimboFreeSnapshotVersion):ge.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;Z((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(vR);return new wt(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return Z(o===1,1966,{count:o}),nn(to(qI(a.documents[0])))})(e.query):(function(a){return nn(zI(a))})(e.query),new bi(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Ge.fromBase64String(e.resumeToken))}function xD(r,e){let t=Ai(e.snapshotVersion),n=Ai(e.lastLimboFreeSnapshotVersion),s;s=er(e.target)?WI(r.es,e.target):Lm(e.target)?$I(r.es,e.target):JI(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:oB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function LD(r){let e=zI({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Kl(e,e.limit,"L"):e}function Il(r,e){return new Mu(e.largestBatchId,Jf(r.es,e.overlayMutation))}function Aw(r,e){let t=e.path.lastSegment();return[r,Pt(e.path.popLast()),t]}function vw(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Ai(n.readTime),documentKey:Pt(n.documentKey.path),largestBatchId:n.largestBatchId}}function vR(r){switch(r.name){case"collection":return new Ii(r.args[0].referenceValue,{});case"collection_group":return new Di(r.args[1].stringValue,{});case"database":return new Ua({});case"documents":return new Ha(r.args.map(e=>e.referenceValue),{});case"where":return new ja(Ng(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new zr(typeof e=="number"?e:Number(e),{})}case"sort":return new qa(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new Tu(Ng(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Ng(r){return r.fieldReferenceValue?new $r(Br("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new j(t.functionValue.name,t.functionValue.args?.map(Ng)||[])})(r):wi._fromProto(r)}var vh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){Z(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Sr(e).oi({index:Qs,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=fa(e),a=Sr(e);return a.add({}).next(o=>{Z(typeof o=="number",49019);let c=new ku(o,t,n,s),l=(function(I,p,k){let x=k.baseMutations.map(ee=>Wl(I.es,ee)),$=k.mutations.map(ee=>Wl(I.es,ee));return{userId:p,batchId:k.batchId,localWriteTimeMs:k.localWriteTime.toMillis(),baseMutations:x,mutations:$}})(this.serializer,this.userId,c),h=[],d=new Le((g,I)=>_e(g.canonicalString(),I.canonicalString()));for(let g of s){let I=DD(this.userId,g.key.path,o);d=d.add(g.key.path.popLast()),h.push(a.put(l)),h.push(i.put(I,rR))}return d.forEach(g=>{h.push(this.indexManager.addToCollectionParentIndex(e,g))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),F.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return Sr(e).get(t).next(n=>n?(Z(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),qs(this.serializer,n)):null)}rs(e,t){return this.ts[t]?F.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Sr(e).oi({index:Qs,range:s},(a,o,c)=>{o.userId===this.userId&&(Z(o.batchId>=n,47524,{ss:n}),i=qs(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=Ys;return Sr(e).oi({index:Qs,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,Ys],[this.userId,Number.POSITIVE_INFINITY]);return Sr(e).ni(Qs,t).next(n=>n.map(s=>qs(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Pl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return fa(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,g=Fn(h);if(l===this.userId&&t.path.isEqual(g))return Sr(e).get(d).next(I=>{if(!I)throw ae(61480,{_s:a,batchId:d});Z(I.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:I.userId,batchId:d}),i.push(qs(this.serializer,I))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Le(_e),s=[];return t.forEach(i=>{let a=Pl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=fa(e).oi({range:o},(l,h,d)=>{let[g,I,p]=l,k=Fn(I);g===this.userId&&i.path.isEqual(k)?n=n.add(p):d.done()});s.push(c)}),F.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Pl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Le(_e);return fa(e).oi({range:a},(c,l,h)=>{let[d,g,I]=c,p=Fn(g);d===this.userId&&n.isPrefixOf(p)?p.length===s&&(o=o.add(I)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(Sr(e).get(i).next(a=>{if(a===null)throw ae(35274,{batchId:i});Z(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(qs(this.serializer,a))}))}),F.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return OD(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),F.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return F.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return fa(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=Fn(i[1]);s.push(c)}else o.done()}).next(()=>{Z(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return FD(e,this.userId,t)}Es(e){return MD(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Ys,lastStreamToken:""})}};function FD(r,e,t){let n=Pl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return fa(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,g]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function Sr(r){return ut(r,En)}function fa(r){return ut(r,$a)}function MD(r){return ut(r,Ou)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kg=class{getBundleMetadata(e,t){return Sw(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:vi(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Sw(e).put((function(s){return{bundleId:s.id,createTime:Ai(Lt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Rw(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:LD(i.bundledQuery),readTime:vi(i.readTime)}})(n)})}saveNamedQuery(e,t){return Rw(e).put((function(s){return{name:s.name,readTime:Ai(Lt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Sw(r){return ut(r,uB)}function Rw(r){return ut(r,cB)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sh=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ia(e).get(Aw(this.userId,t)).next(n=>n?Il(this.serializer,n):null)}getOverlays(e,t){let n=cn();return F.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=cn();return ia(e).oi((s,i)=>{let a=Il(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new Mu(t,a);s.push(this.hs(e,o))}),F.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(Pt(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(ia(e).si(Pg,o))}),F.waitFor(i)}getOverlaysForCollection(e,t,n){let s=cn(),i=Pt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return ia(e).ni(Pg,a).next(o=>{for(let c of o){let l=Il(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=cn(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ia(e).oi({index:SD,range:o},(c,l,h)=>{let d=Il(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return ia(e).put((function(s,i,a){let[o,c,l]=Aw(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:Wl(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function ia(r){return ut(r,lB)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Og=class{Ts(e){return ut(e,Zm)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ge.fromUint8Array(n):Ge.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(je(e.integerValue));else if("doubleValue"in e){let n=je(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(_n(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=Yu(e);if(n===fe.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===fe.ge)this.Ss(e.mapValue,t);else if(n===fe.me)this.As(t,999);else if(n===fe.fe)this.As(t,7);else if(n===fe.de){let s=e.mapValue?.fields,i=s?.[Aa],a=i?.bytesValue,o=_n(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(Ge.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===fe.Pe)this.vs(e.mapValue,t);else if(n===fe.Ve)this.Ds(e.mapValue,t);else if(n===fe.Ie)this.Cs(e.mapValue,t);else if(n===fe.Re)this.Fs(e.mapValue,t);else if(n===fe.Ae){let s=parseFloat(e.mapValue.fields[ur].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ae(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Da(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(je(e.fields[is].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=or(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=ui,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(je(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);ne.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[nr].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[ci]?.stringValue||"";t.ys(_n(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Aa]?.bytesValue||"";t.ys(_n(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[On]?.mapValue?.fields||{};s&&(t.Ls(s[Ta]?.stringValue||""),t.Ls(s[ba]?.stringValue||"")),this.gs(t)}};tr.$s=new tr;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aa=255;function SR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function Pw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=SR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var xg=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=Pw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=Pw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(aa),this.Xs(255)}e_(){this.t_(aa),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===aa?(this.Xs(aa),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===aa?(this.t_(aa),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Lg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},Fg=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},Ks=class{constructor(){this.r_=new xg,this.ascending=new Lg(this.r_),this.descending=new Fg(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $s=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:kl(this.o_),directionalValue:kl(this.a_),orderedDocumentKey:kl(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function Rr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=Nw(r.o_,e.o_),t!==0?t:(t=Nw(r.a_,e.a_),t!==0?t:ne.comparator(r.__,e.__)))}function Nw(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function kl(r){return JB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function kw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Rh=class{constructor(e){this.E_=new Le((t,n)=>nt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(Z(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=Lf(e);if(t!==void 0&&!this.R_(t))return!1;let n=Gs(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Le(nt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new Zs(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new Zs(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new Zs(n.field,n.dir==="asc"?0:1)));return new gi(gi.UNKNOWN_ID,this.collectionId,t,ka.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VD(r){if(Z(r instanceof ve||r instanceof Oe,20012),r instanceof ve){if(r instanceof Hl){let t=r.value.arrayValue?.values?.map(n=>ve.create(r.field,"==",n))||[];return Oe.create(t,"or")}return r}let e=r.filters.map(t=>VD(t));return Oe.create(e,r.op)}function RR(r){if(r.getFilters().length===0)return[];let e=Gg(VD(r));return Z(GD(e),7391),Mg(e)||Vg(e)?[e]:e.getFilters()}function Mg(r){return r instanceof ve}function Vg(r){return r instanceof Oe&&km(r)}function GD(r){return Mg(r)||Vg(r)||(function(t){if(t instanceof Oe&&vf(t)){for(let n of t.getFilters())if(!Mg(n)&&!Vg(n))return!1;return!0}return!1})(r)}function Gg(r){if(Z(r instanceof ve||r instanceof Oe,34018),r instanceof ve)return r;if(r.filters.length===1)return Gg(r.filters[0]);let e=r.filters.map(n=>Gg(n)),t=Oe.create(e,r.op);return t=Ph(t),GD(t)?t:(Z(t instanceof Oe,64498),Z(Pa(t),40251),Z(t.filters.length>1,57927),t.filters.reduce((n,s)=>tC(n,s)))}function tC(r,e){let t;return Z(r instanceof ve||r instanceof Oe,38388),Z(e instanceof ve||e instanceof Oe,25473),t=r instanceof ve?e instanceof ve?(function(s,i){return Oe.create([s,i],"and")})(r,e):Ow(r,e):e instanceof ve?Ow(e,r):(function(s,i){if(Z(s.filters.length>0&&i.filters.length>0,48005),Pa(s)&&Pa(i))return NI(s,i.getFilters());let a=vf(s)?s:i,o=vf(s)?i:s,c=a.filters.map(l=>tC(l,o));return Oe.create(c,"or")})(r,e),Ph(t)}function Ow(r,e){if(Pa(e))return NI(e,r.getFilters());{let t=e.filters.map(n=>tC(r,n));return Oe.create(t,"or")}}function Ph(r){if(Z(r instanceof ve||r instanceof Oe,11850),r instanceof ve)return r;let e=r.getFilters();if(e.length===1)return Ph(e[0]);if(RI(r))return r;let t=e.map(s=>Ph(s)),n=[];return t.forEach(s=>{s instanceof ve?n.push(s):s instanceof Oe&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Oe.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ug=class{constructor(){this.f_=new Vu}addToCollectionParentIndex(e,t){return this.f_.add(t),F.resolve()}getCollectionParents(e,t){return F.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return F.resolve()}deleteFieldIndex(e,t){return F.resolve()}deleteAllFieldIndexes(e){return F.resolve()}createTargetIndexes(e,t){return F.resolve()}getDocumentsMatchingTarget(e,t){return F.resolve(null)}getIndexType(e,t){return F.resolve(0)}getFieldIndexes(e,t){return F.resolve([])}getNextCollectionGroupToUpdate(e){return F.resolve(null)}getMinOffset(e,t){return F.resolve(fn.min())}getMinOffsetFromCollectionGroup(e,t){return F.resolve(fn.min())}updateCollectionGroup(e,t,n){return F.resolve()}updateIndexEntries(e,t){return F.resolve()}},Vu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Le(Se.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Le(Se.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xw="IndexedDbIndexManager",Dl=new Uint8Array(0),Hg=class{constructor(e,t){this.databaseId=t,this.m_=new Vu,this.p_=new wn(n=>jl(n),(n,s)=>xm(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:Pt(s)};return Lw(e).put(i)}return F.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[eI(t),""],!1,!0);return Lw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(Fn(a.parent))}return n})}addFieldIndex(e,t){let n=Zo(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=ua(e);return i.next(o=>{a.put(vw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=Zo(e),s=ua(e),i=oa(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=Zo(e),n=oa(e),s=ua(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return F.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Rh(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=oa(e),s=!0,i=new Map;return F.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=Ie(),o=[];return F.forEach(i,(c,l)=>{z(xw,`Using index ${(function(W){return`id=${W.indexId}|cg=${W.collectionGroup}|f=${W.fields.map(de=>`${de.fieldPath}:${de.kind}`).join(",")}`})(c)} to execute ${jl(t)}`);let h=(function(W,de){let pe=Lf(de);if(pe===void 0)return null;for(let ce of ql(W,pe.fieldPath))switch(ce.op){case"array-contains-any":return ce.value.arrayValue.values||[];case"array-contains":return[ce.value]}return null})(l,c),d=(function(W,de){let pe=new Map;for(let ce of Gs(de))for(let R of ql(W,ce.fieldPath))switch(R.op){case"==":case"in":pe.set(ce.fieldPath.canonicalString(),R.value);break;case"not-in":case"!=":return pe.set(ce.fieldPath.canonicalString(),R.value),Array.from(pe.values())}return null})(l,c),g=(function(W,de){let pe=[],ce=!0;for(let R of Gs(de)){let T=R.kind===0?ow(W,R.fieldPath,W.startAt):uw(W,R.fieldPath,W.startAt);pe.push(T.value),ce&&(ce=T.inclusive)}return new hr(pe,ce)})(l,c),I=(function(W,de){let pe=[],ce=!0;for(let R of Gs(de)){let T=R.kind===0?uw(W,R.fieldPath,W.endAt):ow(W,R.fieldPath,W.endAt);pe.push(T.value),ce&&(ce=T.inclusive)}return new hr(pe,ce)})(l,c),p=this.w_(c,l,g),k=this.w_(c,l,I),x=this.b_(c,l,d),$=this.S_(c.indexId,h,p,g.inclusive,k,I.inclusive,x);return F.forEach($,ee=>n.ii(ee,t.limit).next(W=>{W.forEach(de=>{let pe=ne.fromSegments(de.documentKey);a.has(pe)||(a=a.add(pe),o.push(pe))})}))}).next(()=>o)}return F.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=RR(Oe.create(e.filters,"and")).map(n=>Mf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let g=t?this.x_(t[d/l]):Dl,I=this.v_(e,g,n[d%l],s),p=this.D_(e,g,i[d%l],a),k=o.map(x=>this.v_(e,g,x,!0));h.push(...this.createRange(I,p,k))}return h}v_(e,t,n,s){let i=new $s(e,ne.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new $s(e,ne.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Rh(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return F.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Le(nt.comparator),h=!1;for(let d of c.filters)for(let g of d.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?h=!0:l=l.add(g.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new Ks;for(let s of Gs(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);tr.$s.Ps(i,a)}return n.n_()}x_(e){let t=new Ks;return tr.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new Ks;return tr.$s.Ps(li(this.databaseId,t),n.i_((function(i){let a=Gs(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new Ks);let i=0;for(let a of Gs(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&Vr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);tr.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new Ks;c.seed(o.n_()),tr.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof ve&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=Zo(e),s=ua(e);return(t?n.ni(Rg,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return F.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let g=d?new ka(d.sequenceNumber,new fn(vi(d.readTime),new ne(Fn(d.documentKey)),d.largestBatchId)):ka.empty(),I=h.fields.map(([p,k])=>new Zs(nt.fromServerFormat(p),k));return new gi(h.indexId,h.collectionGroup,I,g)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:_e(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=Zo(e),i=ua(e);return this.B_(e).next(a=>s.ni(Rg,IDBKeyRange.bound(t,t)).next(o=>F.forEach(o,c=>i.put(vw(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return F.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?F.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),F.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?F.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return oa(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return oa(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=oa(e),i=new Le(Rr);return s.oi({index:vD,range:IDBKeyRange.only([n.indexId,this.uid,kl(this.F_(n,t))])},(a,o)=>{i=i.add(new $s(n.indexId,t,kw(o.arrayValue),kw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Le(Rr),s=this.C_(t,e);if(s==null)return n;let i=Lf(t);if(i!=null){let a=e.data.field(i.fieldPath);if(Vr(a))for(let o of a.arrayValue.values||[])n=n.add(new $s(t.indexId,e.key,this.x_(o),s))}else n=n.add(new $s(t.indexId,e.key,Dl,s));return n}k_(e,t,n,s,i){z(xw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,g){let I=c.getIterator(),p=l.getIterator(),k=ra(I),x=ra(p);for(;k||x;){let $=!1,ee=!1;if(k&&x){let W=h(k,x);W<0?ee=!0:W>0&&($=!0)}else k!=null?ee=!0:$=!0;$?(d(x),x=ra(p)):ee?(g(k),k=ra(I)):(k=ra(I),x=ra(p))}})(s,i,Rr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),F.waitFor(a)}B_(e){let t=1;return ua(e).oi({index:AD,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>Rr(a,o)).filter((a,o,c)=>!o||Rr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=Rr(a,e),c=Rr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Dl,ne.empty()),c=s[a+1].l_(this.uid,Dl,ne.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return Rr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Fw)}getMinOffset(e,t){return F.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||ae(44426))).next(Fw)}};function Lw(r){return ut(r,Lu)}function oa(r){return ut(r,lu)}function Zo(r){return ut(r,Xm)}function ua(r){return ut(r,cu)}function Fw(r){Z(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;Om(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new fn(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new Xr(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>ge.fromTimestamp(new He(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ca(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(Z(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return ca(e).oi((a,o)=>{let c=ru(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>F.waitFor(i)).next(()=>s)}forEachTarget(e,t){return ca(e).oi((n,s)=>{let i=ru(this.serializer,s);t(i)})}z_(e){return Mw(e).get(Dh).next(t=>(Z(t!==null,2888),t))}H_(e,t){return Mw(e).put(Dh,t)}J_(e,t){return ca(e).put(xD(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=oB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return ca(e).oi({range:s,index:bD},(a,o,c)=>{let l=ru(this.serializer,o);Qm(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=kr(e);return t.forEach(a=>{let o=Pt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),F.waitFor(s)}removeMatchingKeys(e,t,n){let s=kr(e);return F.forEach(t,i=>{let a=Pt(i.path);return F.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=kr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=kr(e),i=Ie();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=Fn(a[1]),h=new ne(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=Pt(t.path),s=IDBKeyRange.bound([n],[eI(n)],!1,!0),i=0;return kr(e).oi({index:Ym,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return ca(e).get(t).next(n=>n?ru(this.serializer,n):null)}};function ca(r){return ut(r,Ja)}function Mw(r){return ut(r,ri)}function kr(r){return ut(r,za)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qg=class{constructor(e,t){this.db=e,this.garbageCollector=aD(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return Tl(e,n)}removeReference(e,t,n){return Tl(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Tl(e,t)}eo(e,t){return(function(s,i){let a=!1;return MD(s).ai(o=>FD(s,o,i).next(c=>(c&&(a=!0),F.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,ge.min()),kr(e).delete((function(d){return[0,Pt(d.path)]})(a))))});s.push(c)}}).next(()=>F.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Tl(e,t)}X_(e,t){let n=kr(e),s,i=Rt.Lr;return n.oi({index:Ym},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Rt.Lr&&t(new ne(Fn(s)),i),i=l,s=c):i=Rt.Lr}).next(()=>{i!==Rt.Lr&&t(new ne(Fn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Tl(r,e){return kr(r).put((function(n,s){return{targetId:0,path:Pt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function UD(r,e){let t=e;for(let n of r.stages)t=PR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function hB(r,e){return UD(r,[e]).length>0}function HD(r,e){return We(r)?hB(r,e):rB(r,e)}function PR(r,e,t){if(e instanceof Ii)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof ja)return(function(s,i,a){return a.filter(o=>{let c=uu(Ce(i.condition).evaluate(s,o));return c!==void 0&&Bn(c,Kt)})})(r,e,t);if(e instanceof Di)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Ua)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Ha)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof zr)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof qa)return(function(s,i,a){let o=i.orderings.map(c=>({no:Ce(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let g=uu(h.evaluate(s,c)),I=uu(h.evaluate(s,l)),p=Nt(g??cr,I??cr);if(p!==0)return d==="ascending"?p:-p}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Kg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof qa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=uu(Ce(s.expr).evaluate({serializer:r.serializer},t)),a=uu(Ce(s.expr).evaluate({serializer:r.serializer},n)),o=Nt(i||cr,a||cr);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function pf(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof zr)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nh=class{constructor(){this.changes=new wn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Dt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?F.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $g=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Pr(e).put(n)}removeEntry(e,t,n){return Pr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],Ah(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=Dt.newInvalidDocument(t);return Pr(e).oi({index:Nl,range:IDBKeyRange.only(eu(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:Dt.newInvalidDocument(t)};return Pr(e).oi({index:Nl,range:IDBKeyRange.only(eu(t))},(s,i)=>{n={document:this.io(t,i),size:Th(i)}}).next(()=>n)}getEntries(e,t){let n=at();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=at();return Pr(e).oi((n,s)=>{let i=this.io(ne.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=at(),s=new qe(ne.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,Th(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return F.resolve();let s=new Le(Uw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(eu(s.first()),eu(s.last())),a=s.getIterator(),o=a.getNext();return Pr(e).oi({index:Nl,range:i},(c,l,h)=>{let d=ne.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&Uw(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(eu(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=We(t)?Se.fromString(Zu(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),Ah(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Pr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=at();for(let d of l){let g=this.io(ne.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);g.isFoundDocument()&&(HD(t,g)||s.has(g.key))&&(h=h.insert(g.key,g))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=at(),a=Gw(t,n),o=Gw(t,fn.max());return Pr(e).oi({index:TD,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(ne.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new Jg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Vw(e).get(Sg).next(t=>(Z(!!t,20021),t))}ro(e,t){return Vw(e).put(Sg,t)}io(e,t){if(t){let n=AR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(ge.min())))return n}return Dt.newInvalidDocument(e)}};function jD(r){return new $g(r)}var Jg=class extends Nh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new wn(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Le((i,a)=>_e(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=bw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=Th(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=bw(this.uo.serializer,a.convertToNoDocument(ge.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),F.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Vw(r){return ut(r,xu)}function Pr(r){return ut(r,Ih)}function eu(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Gw(r,e){let t=e.documentKey.path.toArray();return[r,Ah(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Uw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=_e(t[i],n[i]),s)return s;return s=_e(t.length,n.length),s||(s=_e(t[t.length-2],n[n.length-2]),s||_e(t[t.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zg=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kh=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&iu(n.mutation,s,en.empty(),He.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ie()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ie()){let s=cn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Hs();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=cn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ie()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=at(),a=ou(),o=(function(){return ou()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof yn)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),iu(h.mutation,l,h.mutation.getFieldMask(),He.now())):a.set(l.key,en.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new zg(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=ou(),s=new qe((a,o)=>a-o),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||en.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||Ie()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=UI();h.forEach(g=>{if(!i.has(g)){let I=vI(t.get(g),n.get(g));I!==null&&d.set(g,I),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return F.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return We(t)?this.getDocumentsMatchingPipeline(e,t,n,s):uS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Fm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):F.resolve(cn()),o=Na,c=i;return a.next(l=>F.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?F.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{c=c.insert(h,g)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,Ie())).next(h=>({batchId:o,changes:GI(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ne(t)).next(n=>{let s=Hs();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Hs();return this.indexManager.getCollectionParents(e,i).next(o=>F.forEach(o,c=>{let l=(function(d,g){return new mi(g,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>rB(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(ir(t)==="collection_group"){let i=Jm(t),a=Hs();return this.indexManager.getCollectionParents(e,i).next(o=>F.forEach(o,c=>{let l=(function(d,g){let I=d.stages.map(p=>p instanceof Di?new Ii(g.canonicalString(),{}):p);return new wt(d.serializer,I)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,ir(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=Ie();for(let c of Ch(t))o=o.add(ne.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new Q("invalid-argument",`Invalid pipeline source to execute offline: ${ar(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>hB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,Dt.newInvalidDocument(o)))});let s=Hs();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&iu(o.mutation,a,en.empty(),He.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(ir(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Se.fromString(Zu(t)),n);case"collection_group":throw new Q("invalid-argument",`Unexpected collection group pipeline: ${ar(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Ch(t).map(s=>ne.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new Q("invalid-argument",`Failed to get overlays for pipeline: ${ar(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wg=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return F.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Lt(s.createTime)}})(t)),F.resolve()}getNamedQuery(e,t){return F.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:LD(s.bundledQuery),readTime:Lt(s.readTime)}})(t)),F.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qg=class{constructor(){this.overlays=new qe(ne.comparator),this.ho=new Map}getOverlay(e,t){return F.resolve(this.overlays.get(t))}getOverlays(e,t){let n=cn();return F.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=cn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),F.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),F.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),F.resolve()}getOverlaysForCollection(e,t,n){let s=cn(),i=t.length+1,a=new ne(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return F.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new qe((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=cn(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=cn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return F.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Mu(t,n));let i=this.ho.get(t);i===void 0&&(i=Ie(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yg=class{constructor(){this.sessionToken=Ge.EMPTY_BYTE_STRING}getSessionToken(e){return F.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,F.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gu=class{constructor(){this.To=new Le(tt.Po),this.Io=new Le(tt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new tt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new tt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new ne(new Se([])),n=new tt(t,e),s=new tt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ne(new Se([])),n=new tt(t,e),s=new tt(t,e+1),i=Ie();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new tt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},tt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ne.comparator(e.key,t.key)||_e(e.wo,t.wo)}static Ro(e,t){return _e(e.wo,t.wo)||ne.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xg=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Le(tt.Po)}checkEmpty(e){return F.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new ku(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new tt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return F.resolve(a)}lookupMutationBatch(e,t){return F.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return F.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return F.resolve(this.mutationQueue.length===0?Ys:this.ss-1)}getAllMutationBatches(e){return F.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new tt(t,0),s=new tt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),F.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Le(_e);return t.forEach(s=>{let i=new tt(s,0),a=new tt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),F.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;ne.isDocumentKey(i)||(i=i.child(""));let a=new tt(new ne(i),0),o=new Le(_e);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),F.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Z(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return F.forEach(t.mutations,s=>{let i=new tt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new tt(t,0),s=this.bo.firstAfterOrEqual(n);return F.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,F.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zg=class{constructor(e){this.Co=e,this.docs=(function(){return new qe(ne.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return F.resolve(n?n.document.mutableCopy():Dt.newInvalidDocument(t))}getEntries(e,t){let n=at();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Dt.newInvalidDocument(s))}),F.resolve(n)}getAllEntries(e){let t=at();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),F.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;We(t)?(i=Se.fromString(Zu(t)),a=h=>hB(t,h)):(i=t.path,a=h=>rB(t,h));let o=at(),c=new ne(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||Om(LI(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return F.resolve(o)}getAllFromCollectionGroup(e,t,n,s){ae(9500)}Fo(e,t){return F.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new em(this)}getSize(e){return F.resolve(this.size)}},em=class extends Nh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),F.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tm=class{constructor(e){this.persistence=e,this.Oo=new wn(t=>oB(t),Qm),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.Mo=0,this.No=new Gu,this.targetCount=0,this.Bo=Xr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),F.resolve()}getLastRemoteSnapshotVersion(e){return F.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return F.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),F.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),F.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Xr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,F.resolve()}updateTargetData(e,t){return this.J_(t),F.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,F.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),F.waitFor(i).next(()=>s)}getTargetCount(e){return F.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return F.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),F.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),F.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),F.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return F.resolve(n)}containsKey(e,t){return F.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Rt(0),this.Uo=!1,this.Uo=!0,this.ko=new Yg,this.referenceDelegate=e(this),this.Qo=new tm(this),this.indexManager=new Ug,this.remoteDocumentCache=(function(s){return new Zg(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new bh(t),this.Ko=new Wg(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Qg,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new Xg(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){z("MemoryPersistence","Starting transaction:",e);let s=new nm(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return F.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},nm=class extends ih{constructor(e){super(),this.currentSequenceNumber=e}},Oh=class r{constructor(e){this.persistence=e,this.zo=new Gu,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ae(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),F.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),F.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),F.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return F.forEach(this.Yo,n=>{let s=ne.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ge.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return F.or([()=>F.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},xh=class r{constructor(e,t){this.persistence=e,this.Xo=new wn(n=>Pt(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=aD(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return F.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return F.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?F.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,ge.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),F.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),F.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),F.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),F.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Vl(e.data.value)),t}eo(e,t,n){return F.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return F.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rm=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new ah("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(ec)})(e),(function(c){c.createObjectStore(Ou,{keyPath:nR}),c.createObjectStore(En,{keyPath:Dw,autoIncrement:!0}).createIndex(Qs,Tw,{unique:!0}),c.createObjectStore($a)})(e),Hw(e),(function(c){c.createObjectStore(Us)})(e));let a=F.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(za),c.deleteObjectStore(Ja),c.deleteObjectStore(ri)})(e),Hw(e)),a=a.next(()=>(function(c){let l=c.store(ri),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ge.min().toTimestamp(),targetCount:0};return l.put(Dh,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(En).ni().next(d=>{c.deleteObjectStore(En),c.createObjectStore(En,{keyPath:Dw,autoIncrement:!0}).createIndex(Qs,Tw,{unique:!0});let g=l.store(En),I=d.map(p=>g.put(p));return F.waitFor(I)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(Wa,{keyPath:hR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(xu)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(uB,{keyPath:BR})})(e),(function(c){c.createObjectStore(cB,{keyPath:dR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(lB,{keyPath:_R});l.createIndex(Pg,yR,{unique:!1}),l.createIndex(SD,wR,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(Ih,{keyPath:sR});l.createIndex(Nl,iR),l.createIndex(TD,aR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(Us))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(Xm,{keyPath:fR,autoIncrement:!0}).createIndex(Rg,pR,{unique:!1}),c.createObjectStore(cu,{keyPath:gR}).createIndex(AD,mR,{unique:!1}),c.createObjectStore(lu,{keyPath:CR}).createIndex(vD,ER,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(cu).clear()}).next(()=>{t.objectStore(lu).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(Zm,{keyPath:IR})})(e)})),n<18&&s>=18&&JB()&&(a=a.next(()=>{t.objectStore(cu).clear()}).next(()=>{t.objectStore(lu).clear()})),a}ta(e){let t=0;return e.store(Us).oi((n,s)=>{t+=Th(s)}).next(()=>{let n={byteSize:t};return e.store(xu).put(Sg,n)})}ea(e){let t=e.store(Ou),n=e.store(En);return t.ni().next(s=>F.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,Ys],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(Qs,a).next(o=>F.forEach(o,c=>{Z(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=qs(this.serializer,c);return OD(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(za),n=e.store(Us);return e.store(ri).get(Dh).next(s=>{let i=[];return n.oi((a,o)=>{let c=new Se(a),l=(function(d){return[0,Pt(d)]})(c);i.push(t.get(l).next(h=>h?F.resolve():(d=>t.put({targetId:0,path:Pt(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>F.waitFor(i))})}ra(e,t){e.createObjectStore(Lu,{keyPath:lR});let n=t.store(Lu),s=new Vu,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Pt(c)})}};return t.store(Us).oi({_i:!0},(a,o)=>{let c=new Se(a);return i(c.popLast())}).next(()=>t.store($a).oi({_i:!0},([a,o,c],l)=>{let h=Fn(o);return i(h.popLast())}))}ia(e){let t=e.store(Ja);return t.oi((n,s)=>{let i=ru(this.serializer,s),a=xD(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(Us),s=[];return n.oi((i,a)=>{let o=t.store(Ih),c=(function(d){return d.document?new ne(Se.fromString(d.document.name).popFirst(5)):d.noDocument?ne.fromSegments(d.noDocument.path):d.unknownDocument?ne.fromSegments(d.unknownDocument.path):ae(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>F.waitFor(s))}_a(e,t){let n=t.store(En),s=jD(this.serializer),i=new Uu(Oh.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??Ie();qs(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),F.forEach(o,(c,l)=>{let h=new gt(l),d=Sh.ns(this.serializer,h),g=i.getIndexManager(h),I=vh.ns(h,this.serializer,g,i.referenceDelegate);return new kh(s,I,d,g).recalculateAndSaveOverlaysForDocumentKeys(new Fu(t,Rt.Lr),c).next()})})}};function Hw(r){r.createObjectStore(za,{keyPath:uR}).createIndex(Ym,cR,{unique:!0}),r.createObjectStore(Ja,{keyPath:"targetId"}).createIndex(bD,oR,{unique:!0}),r.createObjectStore(ri)}var Nr="IndexedDbPersistence",gf=18e5,mf=5e3,Cf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",qD="main",sm=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=g=>Promise.resolve(),!r.En())throw new Q(U.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new qg(this,s),this.Pa=t+qD,this.serializer=new bh(c),this.Ia=new qr(this.Pa,this.ua,new rm(this.serializer)),this.ko=new Og,this.Qo=new jg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=jD(this.serializer),this.Ko=new kg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Xe(Nr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Q(U.FAILED_PRECONDITION,Cf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Rt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>bl(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(os(e))return z(Nr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return z(Nr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return tu(e).get(sa).next(t=>F.resolve(this.ba(t)))}Sa(e){return bl(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,gf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=ut(t,Wa);return n.ni().next(s=>{let i=this.Da(s,gf),a=s.filter(o=>i.indexOf(o)===-1);return F.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?F.resolve(!0):tu(e).get(sa).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,mf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new Q(U.FAILED_PRECONDITION,Cf);return!1}}return!(!this.networkEnabled||!this.inForeground)||bl(e).ni().next(n=>this.Da(n,mf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&z(Nr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[ec,Wa],e=>{let t=new Fu(e,Rt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>bl(e).ni().next(t=>this.Da(t,gf).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return vh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Hg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Sh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){z(Nr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?bR:c===17?kD:c===16?TR:c===15?eC:c===14?ND:c===13?PD:c===12?DR:c===11?RD:void ae(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new Fu(o,this.$o?this.$o.next():Rt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Xe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new Q(U.FAILED_PRECONDITION,rD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return tu(e).get(sa).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,mf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new Q(U.FAILED_PRECONDITION,Cf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return tu(e).put(sa,t)}static En(){return qr.En()}ya(e){let t=tu(e);return t.get(sa).next(n=>this.ba(n)?(z(Nr,"Releasing primary lease."),t.delete(sa)):F.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Xe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;$B()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return z(Nr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Xe(Nr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Xe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function tu(r){return ut(r,ec)}function bl(r){return ut(r,Wa)}function nC(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var im=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=Ie(),s=Ie();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NR(r,e){return ne.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var am=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return $B()?8:sD(Qe())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new am;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return We(t)?F.resolve():n.documentReadCount<this.Wa?(la()<=Ae.DEBUG&&z("QueryEngine","SDK will not create cache indexes for query:",au(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),F.resolve()):(la()<=Ae.DEBUG&&z("QueryEngine","Query:",au(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(la()<=Ae.DEBUG&&z("QueryEngine","The SDK decides to create cache indexes for query:",au(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,nn(t))):F.resolve())}za(e,t){if(We(t))return F.resolve(null);let n=t;if(cw(n))return F.resolve(null);let s=nn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Kl(n,null,"F"),s=nn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=Ie(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,Kl(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(We(t)?(function(a){for(let o of a.stages){if(o instanceof zr||o instanceof mh)return!1;if(o instanceof ja){if(o.condition instanceof Bh&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof $r&&o.condition._expr.params[0].fieldName===wa)continue;return!1}}return!0})(t):cw(t))||s.isEqual(ge.min())?F.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?F.resolve(null):(la()<=Ae.DEBUG&&z("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ww(t)),this.eu(e,a,t,xI(s,Na)).next(o=>o))})}Za(e,t){let n,s;return We(e)?(n=new Le(NR),s=i=>hB(e,i)):(n=new Le(Mm(e)),s=i=>rB(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(We(e))return(function(o){return o.stages.some(c=>c instanceof zr||c instanceof mh)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return la()<=Ae.DEBUG&&z("QueryEngine","Using full collection scan to execute query:",ww(t)),this.ja.getDocumentsMatchingQuery(e,t,fn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rC="LocalStore",kR=3e8,om=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new qe(_e),this.ru=new wn(i=>oB(i),Qm),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new kh(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function KD(r,e,t,n){return new om(r,e,t,n)}async function $D(r,e){let t=he(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=Ie();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function OR(r,e){let t=he(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,g=d.keys(),I=F.resolve();return g.forEach(p=>{I=I.next(()=>h.getEntry(c,p)).next(k=>{let x=l.docVersions.get(p);Z(x!==null,48541),k.version.compareTo(x)<0&&(d.applyToRemoteDocument(k,l),k.isValidDocument()&&(k.setReadTime(l.commitVersion),h.addEntry(k)))})}),I.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=Ie();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function JD(r){let e=he(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function xR(r,e){let t=he(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let g=s.get(d);if(!g)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let I=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?I=I.withResumeToken(Ge.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):h.resumeToken.approximateByteSize()>0&&(I=I.withResumeToken(h.resumeToken,n)),s=s.insert(d,I),(function(k,x,$){return k.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=kR?!0:$.addedDocuments.size+$.modifiedDocuments.size+$.removedDocuments.size>0})(g,I,h)&&o.push(t.Qo.updateTargetData(i,I))});let c=at(),l=Ie();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(LR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(ge.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return F.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function LR(r,e,t){let n=Ie(),s=Ie();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=at();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(ge.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):z(rC,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function FR(r,e){let t=he(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Ys),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function Fh(r,e){let t=he(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,F.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new bi(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Qa(r,e,t){let n=he(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!os(a))throw a;z(rC,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function um(r,e,t){let n=he(r),s=ge.min(),i=Ie();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=he(c),g=d.ru.get(h);return g!==void 0?F.resolve(d.nu.get(g)):d.Qo.getTargetData(l,h)})(n,a,We(e)?e:nn(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:ge.min(),t?i:Ie())).next(o=>(WD(n,o),{documents:o,cu:i})))}function zD(r,e){let t=he(r),n=he(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function cm(r,e){let t=he(r),n=t.iu.get(e)||ge.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,xI(n,Na),Number.MAX_SAFE_INTEGER)).then(s=>(WD(t,s),s))}function WD(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||ge.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Xe(t),this.Au=!1):z("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hn="RemoteStore",hm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Xr(1e3),this.xu=new Xr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Pi(this)&&(z(Hn,"Restarting streams for network reachability change."),await(async function(c){let l=he(c);l.vu.add(4),await tc(l),l.Fu.set("Unknown"),l.vu.delete(4),await BB(l)})(this))})}),this.Fu=new lm(n,s)}};async function BB(r){if(Pi(r))for(let e of r.Du)await e(!0)}async function tc(r){for(let e of r.Du)await e(!1)}function Bm(r,e){return r.wu.get(e)||void 0}function dB(r,e){let t=he(r),n=Bm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=Bm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(g,I){return I%2!=0?g.xu.next():g.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);z(Hn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new bi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),aC(t)?iC(t):ro(t).cr()&&sC(t,i)}function Ya(r,e){let t=he(r),n=ro(t),s=Bm(t,e);z(Hn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&QD(t,s),t.yu.size===0&&(n.cr()?n.hr():Pi(t)&&t.Fu.set("Unknown"))}function sC(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ge.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void z(Hn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}ro(r).wr(e)}function QD(r,e){r.Ou.st(e),ro(r).br(e)}function iC(r){r.Ou=new Uf({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):Ie()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),ro(r).start(),r.Fu.Vu()}function aC(r){return Pi(r)&&!ro(r).ur()&&r.yu.size>0}function Pi(r){return he(r).vu.size===0}function YD(r){r.Ou=void 0}async function MR(r){r.Fu.set("Online")}async function VR(r){r.yu.forEach((e,t)=>{sC(r,e)})}async function GR(r,e){YD(r),aC(r)?(r.Fu.mu(e),iC(r)):r.Fu.set("Unknown")}async function UR(r,e,t){if(r.Fu.set("Online"),e instanceof Jl&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){z(Hn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Mh(r,n)}else if(e instanceof Ea?r.Ou.It(e):e instanceof $l?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(ge.min()))try{let n=await JD(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ge.EMPTY_BYTE_STRING,d.snapshotVersion)),QD(i,l);let g=new bi(d.target,l,h,d.sequenceNumber);sC(i,g)});let c=(function(h,d){let g=new Map;d.targetChanges.forEach((p,k)=>{let x=h.bu.get(k);x!==void 0&&g.set(x,p)});let I=new qe(_e);return d.targetMismatches.forEach((p,k)=>{let x=h.bu.get(p);x!==void 0&&(I=I.insert(x,k))}),new Oa(d.snapshotVersion,g,I,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){z(Hn,"Failed to raise snapshot:",n),await Mh(r,n)}}async function Mh(r,e,t){if(!os(e))throw e;r.vu.add(1),await tc(r),r.Fu.set("Offline"),t||(t=()=>JD(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{z(Hn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await BB(r)})}function XD(r,e){return e().catch(t=>Mh(r,t,e))}async function no(r){let e=he(r),t=Zr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:Ys;for(;HR(e);)try{let s=await FR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,jR(e,s)}catch(s){await Mh(e,s)}ZD(e)&&eT(e)}function HR(r){return Pi(r)&&r.gu.length<10}function jR(r,e){r.gu.push(e);let t=Zr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function ZD(r){return Pi(r)&&!Zr(r).ur()&&r.gu.length>0}function eT(r){Zr(r).start()}async function qR(r){Zr(r).Fr()}async function KR(r){let e=Zr(r);for(let t of r.gu)e.vr(t.mutations)}async function $R(r,e,t){let n=r.gu.shift(),s=vg.from(n,e,t);await XD(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await no(r)}async function JR(r,e){e&&Zr(r).Sr&&await(async function(n,s){if((function(a){return BS(a)&&a!==U.ABORTED})(s.code)){let i=n.gu.shift();Zr(n).Er(),await XD(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await no(n)}})(r,e),ZD(r)&&eT(r)}async function jw(r,e){let t=he(r);t.asyncQueue.verifyOperationInProgress(),z(Hn,"RemoteStore received new credentials");let n=Pi(t);t.vu.add(3),await tc(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await BB(t)}async function dm(r,e){let t=he(r);e?(t.vu.delete(2),await BB(t)):e||(t.vu.add(2),await tc(t),t.Fu.set("Unknown"))}function ro(r){return r.Mu||(r.Mu=(function(t,n,s){let i=he(t);return i.Mr(),new tp(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:MR.bind(null,r),wn:VR.bind(null,r),Sn:GR.bind(null,r),yr:UR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),aC(r)?iC(r):r.Fu.set("Unknown")):(await r.Mu.stop(),YD(r))})),r.Mu}function Zr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=he(t);return i.Mr(),new np(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:qR.bind(null,r),Sn:JR.bind(null,r),Dr:KR.bind(null,r),Cr:$R.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await no(r)):(await r.Nu.stop(),r.gu.length>0&&(z(Hn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Xe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fm=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new ln,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(U.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function oC(r,e){if(Xe("AsyncQueue",`${e}: ${r}`),os(r))return new Q(U.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hu="IndexBackfiller",pm=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){z(hu,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();z(hu,`Documents written: ${t}`)}catch(t){os(t)?z(hu,"Ignoring IndexedDB error during index backfill: ",t):await as(t)}await this.Ju(6e4)})}},gm=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return F.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return z(hu,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(z(hu,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=LI(i);Om(a,n)>0&&(n=a)}),new fn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tT="firestore_clients";function qw(r,e){return`${tT}_${r}_${e}`}var nT="firestore_mutations";function Kw(r,e,t){let n=`${nT}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var rT="firestore_targets";function Ef(r,e){return`${rT}_${r}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kn="SharedClientState",Gh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new Q(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Xe(kn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Bu=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new Q(n.error.code,n.error.message))),i?new r(e,n.state,s):(Xe(kn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Uh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=Vm();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=lI(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Xe(kn,`Failed to parse client data for instance '${e}': ${t}`),null)}},mm=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Xe(kn,`Failed to parse online state: ${e}`),null)}},Hu=class{constructor(){this.activeTargetIds=Vm()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},du=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new qe(_e),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=qw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new Hu),this.hc=new RegExp(`^${tT}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${nT}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${rT}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(qw(this.persistenceKey,n));if(s){let i=Uh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(Ef(this.persistenceKey,e));if(s){let i=Bu.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Ef(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return z(kn,"READ",e,t),t}setItem(e,t){z(kn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){z(kn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(z(kn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Xe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=Rt.Lr;if(i!=null)try{let o=JSON.parse(i);Z(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Xe(kn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==Rt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new Gh(this.currentUser,e,t,n),i=Kw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=Kw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=Ef(this.persistenceKey,e),i=new Bu(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return Uh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Gh.tc(new gt(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return Bu.tc(s,t)}Vc(e){return mm.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);z(kn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=Vm();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Hh=class{constructor(){this.Qc=new Hu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Hu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sT(){return typeof window<"u"?window:null}function Ol(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ju=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||ne.comparator(t.key,n.key):(t,n)=>ne.comparator(t.key,n.key),this.keyedMap=Hs(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh=class{constructor(){this.Kc=new qe(ne.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ae(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Xa=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,ju.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&aB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cm=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Em=class{constructor(){this.queries=$w(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=he(t),i=s.queries;s.queries=$w(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new Q(U.ABORTED,"Firestore shutting down"))}};function $w(){return new wn(r=>ID(r),aB)}async function iT(r,e){let t=he(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Cm,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=oC(a,`Initialization of query '${We(e.query)?ar(e.query):au(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&uC(t)}async function aT(r,e){let t=he(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function zR(r,e){let t=he(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&uC(t)}function WR(r,e,t){let n=he(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function uC(r){r.Yc.forEach(e=>{e.next()})}var _m;(function(r){r.Default="default",r.Cache="cache"})(_m||(_m={}));var qh=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Xa(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Xa.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==_m.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kh=class{constructor(e){this.key=e}},$h=class{constructor(e){this.key=e}},ym=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=Ie(),this.mutatedKeys=Ie(),this.Rl=We(e)?Kg(e):Mm(e),this.Al=new ju(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new jh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,g)=>{let I=s.get(d),p=HD(this.query,g)?g:null,k=!!I&&this.mutatedKeys.has(I.key),x=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),$=!1;I&&p?I.data.isEqual(p.data)?k!==x&&(n.track({type:3,doc:p}),$=!0):this.pl(I,p)||(n.track({type:2,doc:p}),$=!0,(c&&this.Rl(p,c)>0||l&&this.Rl(p,l)<0)&&(o=!0)):!I&&p?(n.track({type:0,doc:p}),$=!0):I&&!p&&(n.track({type:1,doc:I}),$=!0,(c||l)&&(o=!0)),$&&(p?(a=a.add(p),i=x?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(We(this.query)){let d=[];a.forEach(p=>d.push(p));let g=UD(this.query,d),I=new ju(Kg(this.query));for(let p of g)I=I.add(p);a.forEach(p=>{I.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),a=I}else{let d=this.yl(this.query);for(;a.size>h;){let g=d==="F"?a.last():a.first();a=a.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return We(e)?pf(e)?.limit:e.limit||void 0}yl(e){if(We(e)){let t=pf(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(We(e)){let n=pf(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(I,p){let k=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ae(20277,{Bt:x})}};return k(I)-k(p)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new Xa(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new jh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=Ie(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new $h(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Kh(n))}),t}vl(e){this.Tl=e.cu,this.Il=Ie();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Xa.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},so="SyncEngine",wm=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Im=class{constructor(e){this.key=e,this.Cl=!1}},Dm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new wn(o=>ID(o),aB),this.Ml=new Map,this.Nl=new Set,this.Bl=new qe(ne.comparator),this.Ll=new Map,this.$l=new Gu,this.Ul={},this.kl=new Map,this.Ql=Xr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function QR(r,e,t=!0){let n=fB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await oT(n,e,t,!0),s}async function YR(r,e){let t=fB(r);await oT(t,e,!0,!1)}async function oT(r,e,t,n){let s=await Fh(r.localStore,We(e)?e:nn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await cC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&dB(r.remoteStore,s),o}async function cC(r,e,t,n,s){r.Kl=(d,g,I)=>(async function(k,x,$,ee){let W=x.view.dl($);W.Xa&&(W=await um(k.localStore,x.query,!1).then(({documents:R})=>x.view.dl(R,W)));let de=ee&&ee.targetChanges.get(x.targetId),pe=ee&&ee.targetMismatches.get(x.targetId)!=null,ce=x.view.applyChanges(W,k.isPrimaryClient,de,pe);return Tm(k,x.targetId,ce.Sl),ce.snapshot})(r,d,g,I);let i=await um(r.localStore,e,!0),a=new ym(e,i.cu),o=a.dl(i.documents),c=yu.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Tm(r,t,l.Sl);let h=new wm(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function XR(r,e,t){let n=he(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!aB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Qa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Ya(n.remoteStore,s.targetId),Za(n,s.targetId)}).catch(as)):(Za(n,s.targetId),await Qa(n.localStore,s.targetId,!0))}async function ZR(r,e){let t=he(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Ya(t.remoteStore,n.targetId))}async function eP(r,e,t){let n=dC(r);try{let s=await(function(a,o){let c=he(a),l=He.now(),h=o.reduce((I,p)=>I.add(p.key),Ie()),d,g;return c.persistence.runTransaction("Locally write mutations","readwrite",I=>{let p=at(),k=Ie();return c.su.getEntries(I,h).next(x=>{p=x,p.forEach(($,ee)=>{ee.isValidDocument()||(k=k.add($))})}).next(()=>c.localDocuments.getOverlayedDocuments(I,p)).next(x=>{d=x;let $=[];for(let ee of o){let W=aS(ee,d.get(ee.key).overlayedDocument);W!=null&&$.push(new yn(ee.key,W,II(W.value.mapValue),qt.exists(!0)))}return c.mutationQueue.addMutationBatch(I,l,$,o)}).next(x=>{g=x;let $=x.applyToLocalDocumentSet(d,k);return c.documentOverlayCache.saveOverlays(I,x.batchId,$)})}).then(()=>({batchId:g.batchId,changes:GI(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new qe(_e)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await us(n,s.changes),await no(n.remoteStore)}catch(s){let i=oC(s,"Failed to persist write");t.reject(i)}}async function uT(r,e){let t=he(r);try{let n=await xR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(Z(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?Z(a.Cl,14607):s.removedDocuments.size>0&&(Z(a.Cl,42227),a.Cl=!1))}),await us(t,n,e)}catch(n){await as(n)}}function Jw(r,e,t){let n=he(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=he(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let g of d.zc)g.Zc(o)&&(l=!0)}),l&&uC(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function tP(r,e,t){let n=he(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new qe(ne.comparator);a=a.insert(i,Dt.newNoDocument(i,ge.min()));let o=Ie().add(i),c=new Oa(ge.min(),new Map,new qe(_e),a,at(),o);await uT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),BC(n)}else await Qa(n.localStore,e,!1).then(()=>Za(n,e,t)).catch(as)}async function nP(r,e){let t=he(r),n=e.batch.batchId;try{let s=await OR(t.localStore,e);hC(t,n,null),lC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await us(t,s)}catch(s){await as(s)}}async function rP(r,e,t){let n=he(r);try{let s=await(function(a,o){let c=he(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(Z(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);hC(n,e,t),lC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await us(n,s)}catch(s){await as(s)}}function lC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function hC(r,e,t){let n=he(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function Za(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||cT(r,n)})}function cT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Ya(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),BC(r))}function Tm(r,e,t){for(let n of t)n instanceof Kh?(r.$l.addReference(n.key,e),sP(r,n)):n instanceof $h?(z(so,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||cT(r,n.key)):ae(19791,{Gl:n})}function sP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(z(so,"New document in limbo: "+t),r.Nl.add(n),BC(r))}function BC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new ne(Se.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Im(t)),r.Bl=r.Bl.insert(t,n),dB(r.remoteStore,new bi(nn(to(t.path)),n,"TargetPurposeLimboResolution",Rt.Lr))}}async function us(r,e,t){let n=he(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=im.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=he(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>F.forEach(l,g=>F.forEach(g.Ua,I=>h.persistence.referenceDelegate.addReference(d,g.targetId,I)).next(()=>F.forEach(g.ka,I=>h.persistence.referenceDelegate.removeReference(d,g.targetId,I)))))}catch(d){if(!os(d))throw d;z(rC,"Failed to update sequence numbers: "+d)}for(let d of l){let g=d.targetId;if(!d.fromCache){let I=h.nu.get(g),p=I.snapshotVersion,k=I.withLastLimboFreeSnapshotVersion(p);h.nu=h.nu.insert(g,k)}}})(n.localStore,i))}async function iP(r,e){let t=he(r);if(!t.currentUser.isEqual(e)){z(so,"User change. New user:",e.toKey());let n=await $D(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new Q(U.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await us(t,n.ou)}}function aP(r,e){let t=he(r),n=t.Ll.get(e);if(n&&n.Cl)return Ie().add(n.key);{let s=Ie(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function oP(r,e){let t=he(r),n=await um(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&Tm(t,e.targetId,s.Sl),s}async function uP(r,e){let t=he(r);return cm(t.localStore,e).then(n=>us(t,n))}async function cP(r,e,t,n){let s=he(r),i=await(function(o,c){let l=he(o),h=he(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(g=>g?l.localDocuments.getDocuments(d,g):F.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await no(s.remoteStore):t==="acknowledged"||t==="rejected"?(hC(s,e,n||null),lC(s,e),(function(o,c){he(he(o).mutationQueue).cs(c)})(s.localStore,e)):ae(6720,"Unknown batchState",{jl:t}),await us(s,i)):z(so,"Cannot apply mutation batch with id: "+e)}async function lP(r,e){let t=he(r);if(fB(t),dC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await zw(t,n.toArray());t.ql=!0,await dm(t.remoteStore,!0);for(let i of s)dB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(Za(t,a),Qa(t.localStore,a,!0))),Ya(t.remoteStore,a)}),await s,await zw(t,n),(function(a){let o=he(a);o.Ll.forEach((c,l)=>{Ya(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new qe(ne.comparator)})(t),t.ql=!1,await dm(t.remoteStore,!1)}}async function zw(r,e,t){let n=he(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await Fh(n.localStore,We(c[0])?c[0]:nn(c[0]));for(let l of c){let h=n.Ol.get(l),d=await oP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await zD(n.localStore,a);o=await Fh(n.localStore,l),await cC(n,lT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function lT(r){return er(r)?r:FI(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function hP(r){return(function(t){return he(he(t).persistence).La()})(he(r).localStore)}async function BP(r,e,t,n){let s=he(r);if(s.ql)return void z(so,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(We(i[0]))switch(ir(i[0])){case"collection_group":case"collection":a=await cm(s.localStore,CD(i[0]));break;case"documents":a=await(function(l,h){let d=he(l),g=Ie(...Ch(h).map(I=>ne.fromPath(I)));return d.persistence.runTransaction("Get documents for pipeline","readonly",I=>d.su.getEntries(I,g)).then(I=>I)})(s.localStore,i[0]);break;default:hn(""),a=Hs()}else a=await cm(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Oa.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ge.EMPTY_BYTE_STRING);await us(s,a,o);break}case"rejected":await Qa(s.localStore,e,!0),Za(s,e,n);break;default:ae(64155,t)}}async function dP(r,e,t){let n=fB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){z(so,"Adding an already active target "+s);continue}let i=await zD(n.localStore,s),a=await Fh(n.localStore,i);await cC(n,lT(i),a.targetId,!1,a.resumeToken),dB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Qa(n.localStore,s,!1).then(()=>{Ya(n.remoteStore,s),Za(n,s)}).catch(as)}}function fB(r){let e=he(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=uT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=aP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=tP.bind(null,e),e.Fl.yr=zR.bind(null,e.eventManager),e.Fl.Wl=WR.bind(null,e.eventManager),e}function dC(r){let e=he(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=nP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=rP.bind(null,e),e}var es=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=sB(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return KD(this.persistence,new Lh,e.initialUser,this.serializer)}Hl(e){return new Uu(Oh.Jo,this.serializer)}zl(e){return new Hh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};es.provider={build:()=>new es};var Jh=class extends es{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Z(this.persistence.referenceDelegate instanceof xh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new oh(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?jt.withCacheSize(this.cacheSizeBytes):jt.DEFAULT;return new Uu(n=>xh.Jo(n,t),this.serializer)}},qu=class extends es{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await dC(this.Xl.syncEngine),await no(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return KD(this.persistence,new Lh,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new oh(n,e.asyncQueue,t)}Zl(e,t){let n=new gm(t,this.persistence);return new pm(e.asyncQueue,n)}Hl(e){let t=nC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?jt.withCacheSize(this.cacheSizeBytes):jt.DEFAULT;return new sm(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,sT(),Ol(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Hh}},zh=class extends qu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof du&&(this.sharedClientState.syncEngine={$c:cP.bind(null,t),Uc:BP.bind(null,t),kc:dP.bind(null,t),La:hP.bind(null,t),Lc:uP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await lP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=sT();if(!du.En(t))throw new Q(U.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=nC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new du(t,e.asyncQueue,n,e.clientId,e.initialUser)}},ts=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Jw(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=iP.bind(null,this.syncEngine),await dm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Em})()}createDatastore(e){let t=sB(e.databaseInfo.databaseId),n=NS(e.databaseInfo);return kS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new hm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Jw(this.syncEngine,t,0),(function(){return th.En()?new th:new Yf})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new Dm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=he(t);z(Hn,"RemoteStore shutting down."),n.vu.add(5),await tc(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};ts.provider={build:()=>new ts};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns="FirestoreClient",bm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=gt.UNAUTHENTICATED,this.clientId=_a.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{z(ns,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(z(ns,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new ln;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=oC(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function _f(r,e){r.asyncQueue.verifyOperationInProgress(),z(ns,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await $D(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function Ww(r,e){r.asyncQueue.verifyOperationInProgress();let t=await fP(r);z(ns,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>jw(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>jw(e.remoteStore,s)),r._onlineComponents=e}async function fP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){z(ns,"Using user provided OfflineComponentProvider");try{await _f(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===U.FAILED_PRECONDITION||s.code===U.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;hn("Error using user provided cache. Falling back to memory cache: "+t),await _f(r,new es)}}else z(ns,"Using default OfflineComponentProvider"),await _f(r,new Jh(void 0));return r._offlineComponents}async function hT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(z(ns,"Using user provided OnlineComponentProvider"),await Ww(r,r._uninitializedComponentsProvider._online)):(z(ns,"Using default OnlineComponentProvider"),await Ww(r,new ts))),r._onlineComponents}function pP(r){return hT(r).then(e=>e.syncEngine)}async function Am(r){let e=await hT(r),t=e.eventManager;return t.onListen=QR.bind(null,e.syncEngine),t.onUnlisten=XR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=YR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=ZR.bind(null,e.syncEngine),t}function BT(r,e,t,n){let s=new Vh(n),i=new qh(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>iT(await Am(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>aT(await Am(r),i))}}function dT(r,e,t={}){let n=new ln;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Vh({next:g=>{h.Lu(),a.enqueueAndForget(()=>aT(i,d));let I=g.docs.has(o);!I&&g.fromCache?l.reject(new Q(U.UNAVAILABLE,"Failed to get document because the client is offline.")):I&&g.fromCache&&c&&c.source==="server"?l.reject(new Q(U.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(g)},error:g=>l.reject(g)}),d=new qh(to(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return iT(i,d)})(await Am(r),r.asyncQueue,e,t,n)),n.promise}function fT(r,e){let t=new ln;return r.asyncQueue.enqueueAndForget(async()=>eP(await pP(r),e,t)),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fC=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ot(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new gP(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Br("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},gP=class extends fC{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wh=class{convertValue(e,t="none"){switch(rt(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Mr(e))return this.convertToInt32Value(e.mapValue);if(dn(e))return this.convertToDecimal128Value(e.mapValue)}return je(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(_n(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ei.instance();case 1:return _i.instance();default:throw ae(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return ss(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[ui].arrayValue?.values?.map(n=>je(n.doubleValue));return new rn(t)}convertToBsonObjectId(e){let t=e.fields?.[ci]?.stringValue??"";return new xa(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Aa],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=_n(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Vn(Ge.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[nr],n=Number(t?.mapValue?.fields?.[pu]?.integerValue),s=Number(t?.mapValue?.fields?.[gu]?.integerValue);return new La(n,s)}convertToRegexValue(e){let t=e.fields?.[On]?.mapValue?.fields?.[Ta]?.stringValue??"",n=e.fields?.[On]?.mapValue?.fields?.[ba]?.stringValue??"";return new Ga(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[is]?.integerValue);return new Va(t)}convertToDecimal128Value(e){let t=e.fields?.[ur]?.stringValue??"";return new Fa(t)}convertGeoPoint(e){return new rr(je(e.latitude),je(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Wu(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Ia(e));default:return null}}convertTimestamp(e){let t=or(e);return new He(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=Se.fromString(e);Z(XI(n),9688,{name:e});let s=new Fr(n.get(1),n.get(3)),i=new ne(n.popFirst(5));return s.isEqual(t)||Xe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pT(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qw="AsyncQueue",Qh=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new rh(this,"async_queue_retry"),this.TE=()=>{let n=Ol();n&&z(Qw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Ol();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Ol();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new ln;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!os(e))throw e;z(Qw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Xe("INTERNAL UNHANDLED ERROR: ",Yw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=fm.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ae(47125,{dE:Yw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Yw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class extends jm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new Qh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Qh(e),this._firestoreClient=void 0,await e}}};function pC(r,e,t){t||(t=Ml);let n=zi(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(gn(i,e))return s;throw new Q(U.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(U.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<iD)throw new Q(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&ws(e.host)&&Tc(e.host),n.initialize({options:e,instanceIdentifier:t})}function nc(r){if(r._terminated)throw new Q(U.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||mP(r),r._firestoreClient}function mP(r){let e=r._freezeSettings(),t=xS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new bm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function gC(r){if(r._initialized&&!r._terminated)throw new Q(U.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new ln;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!qr.En())return Promise.resolve();let s=n+qD;await qr.delete(s)})(nC(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function mC(r){return qE(r.app,"firestore",r._databaseId.database),r._delete()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ku=class extends Wh{constructor(e){super(),this.firestore=e}convertBytes(e){return new Vn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ot(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Or=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Lr=class r extends fC{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new si(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Br("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(U.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Lr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Lr._jsonSchema={type:Ze("string",Lr._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};var si=class extends Lr{data(e={}){return super.data(e)}},ii=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Or(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new si(this._firestore,this._userDataWriter,n.key,n,new Or(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(U.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{We(s._snapshot.query)?Kg(s._snapshot.query):Mm(s.query._query);let c=new si(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new si(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:CP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(U.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=_a.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function CP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ae(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ii._jsonSchemaVersion="firestore/querySnapshot/1.0",ii._jsonSchema={type:Ze("string",ii._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new Q(U.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var rc=class{},EC=class extends rc{};function yT(r,e,...t){let n=[];e instanceof rc&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof _C).length,o=i.filter(c=>c instanceof pB).length;if(a>1||a>0&&o>0)throw new Q(U.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var pB=class r extends EC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return IT(e._query,t),new yi(e.firestore,e.converter,nB(e._query,t))}_parse(e){let t=qm(e.firestore);return(function(i,a,o,c,l,h,d){let g;if((function(k,x){if(typeof k=="number"&&isNaN(k)&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(k===null&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new Q(U.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){mT(d,h);let p=[];for(let k of d)p.push(gT(c,i,k));g={arrayValue:{values:p}}}else g=gT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||mT(d,h),g=hD(o,a,d,h==="in"||h==="not-in");return ve.create(l,h,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function wT(r,e,t){let n=e,s=Br("where",r);return pB._create(s,n,t)}var _C=class r extends rc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Oe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)IT(a,c),a=nB(a,c)})(e._query,t),new yi(e.firestore,e.converter,nB(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function gT(r,e,t){if(typeof(t=Je(t))=="string"){if(t==="")throw new Q(U.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Fm(e)&&t.indexOf("/")!==-1)throw new Q(U.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(Se.fromString(t));if(!ne.isDocumentKey(n))throw new Q(U.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return li(r,new ne(n))}if(t instanceof ot)return li(r,t._key);throw new Q(U.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ju(t)}.`)}function mT(r,e){if(!Array.isArray(r)||r.length===0)throw new Q(U.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function IT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(U.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(U.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CT(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var yC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=_P(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function DT(r){return new yC(r)}var wC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ts.provider,this._offlineComponentProvider={build:t=>new qu(t,e?.cacheSizeBytes,this.forceOwnership)}}},IC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ts.provider,this._offlineComponentProvider={build:t=>new zh(t,e?.cacheSizeBytes)}}};function _P(r){return new wC(r?.forceOwnership)}function TT(){return new IC}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=qm(e)}set(e,t,n){this._verifyNotCommitted();let s=CC(e,this._firestore),i=pT(s.converter,t,n),a=uD(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,qt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=CC(e,this._firestore),a;return a=typeof(t=Je(t))=="string"||t instanceof Ci?lD(this._dataReader,"WriteBatch.update",i._key,t,n,s):cD(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,qt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=CC(e,this._firestore);return this._mutations=this._mutations.concat(new fi(t._key,qt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Q(U.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function CC(r,e){if((r=Je(r)).firestore!==e)throw new Q(U.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bT(r){r=Si(r,ot);let e=Si(r.firestore,rs),t=nc(e);return dT(t,r._key).then(n=>AT(e,r,n))}function gB(r,...e){r=Je(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||CT(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(CT(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof ot)a=Si(r.firestore,rs),o=to(r._key.path),i={next:l=>{e[n]&&e[n](AT(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Si(r,yi);a=Si(l.firestore,rs),o=l._query;let h=new Ku(a);i={next:d=>{e[n]&&e[n](new ii(a,h,l,d))},error:e[n+1],complete:e[n+2]},EP(r._query)}let c=nc(a);return BT(c,o,s,i)}function yP(r,e){let t=nc(r);return fT(t,e)}function AT(r,e,t){let n=t.docs.get(e._key),s=new Ku(r);return new Lr(r,s,e._key,n,new Or(t.hasPendingWrites,t.fromCache),e.converter)}function vT(r){return r=Si(r,rs),nc(r),new DC(r,e=>yP(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ET="@firebase/firestore",_T="4.21.0";(function(e,t=!0){Xw(br),Tr(new sn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new rs(new Xl(n.getProvider("auth-internal")),new eh(a,n.getProvider("app-check-internal")),cI(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),mn(ET,_T,e),mn(ET,_T,"esm2020")})();var Fe=r=>document.getElementById(r),se=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),mB=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),_B=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),io=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},st=()=>_B(new Date),CB=(r,e)=>{let t=io(r);return t.setDate(t.getDate()+e),_B(t)},ls=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],EB=[1,2,3,4,5,6,0],SC=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],vC=r=>{let e=io(r);return e.getDate()+" "+SC[e.getMonth()].slice(0,3)+" "+e.getFullYear()},TC=r=>ls[io(r).getDay()]+", "+vC(r),jn=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},ST=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},bC=(r,e)=>Math.round((jn(e)-jn(r))/60*100)/100,In=r=>String(Math.round(r*100)/100),pn=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),cs=(r,e)=>(r||"").localeCompare(e||""),AC={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",batal:"Kelas batal"},RT=["Tidak suka","Kurang suka","Biasa","Suka","Suka sangat"],wP="Pusat Tuisyen Sinergi Gemilang",PT=[["utama","Ringkasan"],["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["bayar","Bayaran"],["prestasi","Prestasi"],["tetapan","Tetapan"]],IP=["Bayaran dikira mengikut jam mengajar yang dihadiri, berdasarkan kadar sejam yang dinyatakan di atas.","Sesi yang tidak dihadiri tidak dibayar. Jika kelas diambil oleh guru ganti, bayaran sesi itu diberikan kepada guru ganti.","Kelas gabungan, iaitu beberapa tahap yang diajar serentak, dikira sebagai satu sesi.","Tutor hendaklah memaklumkan pihak pusat seawal mungkin jika tidak dapat hadir, supaya guru ganti dapat diatur.","Tutor hendaklah hadir tepat pada masanya dan membuat persediaan mengajar yang mencukupi.","Maklumat pelajar dan ibu bapa adalah sulit dan tidak boleh didedahkan kepada pihak lain.","Jadual kelas boleh dipinda mengikut keperluan pusat dengan makluman awal kepada tutor.","Pelantikan ini boleh ditamatkan oleh mana-mana pihak dengan notis bertulis 14 hari."],sc=r=>{let e=io(r);return e.getDate()+" "+SC[e.getMonth()]+" "+e.getFullYear()},NT=null,kT=()=>NT??=new Promise((r,e)=>{let t=document.createElement("script");t.src="surat.js",t.onload=()=>r(self.jspdf.jsPDF),t.onerror=()=>{NT=null,t.remove(),e(Error())},document.head.append(t)});function DP(r,e){let t=new r({unit:"mm",format:"a4"}),n=22,s=166,i=297,a=0,o=(p,k=11,x="#1b1a38")=>{t.setFont("helvetica",p?"bold":"normal"),t.setFontSize(k),t.setTextColor(x)},c=p=>{a+p>i-22&&(t.addPage(),a=24)},l=(p,{b:k=0,z:x=11,x:$=n,w:ee=s,jarak:W=3,c:de}={})=>{o(k,x,de);let pe=x*.48;for(let ce of t.splitTextToSize(String(p),ee))c(pe),t.text(ce,$,a),a+=pe;a+=W};t.addImage(self.LOGO_SURAT,"JPEG",n,12,30,25.9),o(1,17,"#14573a");let h=t.splitTextToSize(e.pusat,s-36);t.text(h,n+36,20),o(0,9.5,"#45445e");{let p=26+(h.length-1)*7;for(let k of[...t.splitTextToSize(e.alamatP||"",s-36),[e.telP&&"Tel: "+e.telP,e.emelP].filter(Boolean).join("   "),[e.webP,e.daftar&&"No. pendaftaran: "+e.daftar].filter(Boolean).join("   ")].flatMap(x=>x?t.splitTextToSize(x,s-36):[]))t.text(k,n+36,p),p+=4.4;a=Math.max(42,p)}if(t.setFillColor("#14573a"),t.rect(n,a,s,1.1,"F"),t.setFillColor("#f9ed12"),t.rect(n,a+1.1,s,.7,"F"),a+=11,o(0),t.text("Rujukan: "+e.ruj,n,a),t.text("Tarikh: "+sc(e.tarikh),n+s,a,{align:"right"}),a+=11,l(e.nama,{b:1,jarak:.4}),e.ic&&l("No. KP: "+e.ic,{jarak:.4}),e.alamat)for(let p of e.alamat.split(`
`))l(p,{jarak:.4});a+=6,l("Tuan/Puan,",{jarak:4}),l("SURAT PELANTIKAN SEBAGAI "+e.jawatan.toUpperCase(),{b:1,z:12.5,jarak:4}),l("Dengan hormatnya perkara di atas dirujuk.",{jarak:3.5}),l(`2.  Sukacita dimaklumkan bahawa ${e.pusat} melantik tuan/puan sebagai ${e.jawatan} mulai ${sc(e.mula)}${e.tamat?" hingga "+sc(e.tamat):""}. Butiran pelantikan adalah seperti berikut:`,{jarak:4});let d=(p,k)=>{o(0,10.5);let x=t.splitTextToSize(k,s-58),$=Math.max(1,x.length)*5+3.4;c($),t.setDrawColor("#cde3d7"),t.setLineWidth(.25),t.line(n,a+$-4.6,n+s,a+$-4.6),o(1,10.5),t.text(p,n+1,a),o(0,10.5),t.text(x,n+56,a),a+=$+.8};d("Jawatan",e.jawatan),e.subjek&&d("Subjek",e.subjek),d("Tarikh mula",sc(e.mula)),e.tamat&&d("Tarikh tamat",sc(e.tamat));for(let[p,k]of e.kadar)d(p,k);a+=4;let g=3;if(e.kelas.length){c(24),l(`${g++}.  Kelas yang ditugaskan setakat tarikh surat ini:`,{jarak:2.5});let p=()=>{t.setFillColor("#14573a"),t.rect(n,a-4.6,s,6.8,"F"),o(1,10,"#ffffff"),t.text("Hari",n+2,a),t.text("Masa",n+28,a),t.text("Kelas",n+86,a),a+=7.4};p();for(let[k,x,$]of e.kelas){o(0,10);let ee=t.splitTextToSize($,s-88),W=ee.length*4.8+2.4;a+W>i-22&&(t.addPage(),a=24,p(),o(0,10)),t.text(k,n+2,a),t.text(x,n+28,a),t.text(ee,n+86,a),t.setDrawColor("#cde3d7"),t.line(n,a+W-4.7,n+s,a+W-4.7),a+=W+.4}a+=5}c(20),l(`${g++}.  Pelantikan ini tertakluk kepada terma berikut:`,{jarak:2}),e.terma.forEach((p,k)=>{o(0,10.5);let x=t.splitTextToSize(p,s-14);c(x.length*5),t.text(`(${String.fromCharCode(97+k%26)})`,n+4,a),t.text(x,n+13,a),a+=x.length*5+1.4}),a+=3,l(`${g}.  Sila tandatangan ruangan penerimaan di bawah dan kembalikan satu salinan kepada pihak pusat. Kerjasama tuan/puan didahului dengan ucapan terima kasih.`,{jarak:5}),c(48),l("Yang benar,",{jarak:18}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n,a,n+70,a),a+=5,l(e.tt||"Nama:",{b:!!e.tt,jarak:.3}),l(e.ttJ||"Jawatan:",{jarak:.3}),l(e.pusat,{jarak:9}),c(62),t.setDrawColor("#14573a"),t.setLineWidth(.4),t.rect(n,a-2,s,56),a+=5,l("PENERIMAAN PELANTIKAN",{b:1,x:n+5,w:s-10,jarak:2}),l(`Saya, ${e.nama}${e.ic?" (No. KP: "+e.ic+")":""}, menerima pelantikan ini dan bersetuju dengan terma yang dinyatakan di atas.`,{x:n+5,w:s-10,z:10.5,jarak:17}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n+5,a,n+75,a),t.line(n+100,a,n+s-5,a),a+=5,o(0,10),t.text("Tandatangan",n+5,a),t.text("Tarikh",n+100,a);let I=t.getNumberOfPages();for(let p=1;p<=I;p++)t.setPage(p),o(0,8.5,"#6b6a80"),t.text(e.ruj,n,i-10),t.text(`Muka surat ${p} daripada ${I}`,n+s,i-10,{align:"right"});return t.output("blob")}function OT({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrSesi:new Map,hrPrestasi:new Map,hrTetapan:new Map},s={},i={},a=()=>PT.some(([m])=>m===location.hash.slice(1))?location.hash.slice(1):"utama",o=m=>{c=m,a()!==m&&(location.hash=m),zt(),scrollTo(0,0)},c=a(),l="aktif",h="",d=st(),g=st().slice(0,7),I=null,p=0,k=CB(st(),-100).slice(0,8)+"01",x=()=>{let m=n.hrTetapan.get("pusat")||{},y=n.hrTetapan.get("surat")||{};return{P:{...m,nama:m.nama||wP,alamat:m.alamat??y.alamat??"",tel:m.tel??y.tel??"",daftar:m.daftar??y.daftar??""},T:{...y,jawatan:y.jawatan||"Pengurus",jawatanT:y.jawatanT||"Tutor Sambilan",awalan:y.awalan||"PTSG/TUTOR",terma:y.terma?.length?y.terma:IP}}},$=(m,y)=>Ri(r,"data",e,m,y);function ee(m){i[m]?.(),s[m]={ok:!1,pend:!1};let y=Xu(r,"data",e,m);i[m]=gB(m==="hrSesi"?yT(y,wT("tarikh",">=",k)):y,{includeMetadataChanges:!0},A=>{n[m]=new Map(A.docs.map(_=>[_.id,_.data()])),s[m]={ok:!A.metadata.fromCache,pend:A.metadata.hasPendingWrites},Gt()},A=>{s[m]={ok:!1,pend:!1,ralat:A.code},Gt()})}let W=m=>{m<k&&(k=m.slice(0,8)+"01",i.hrSesi&&ee("hrSesi"))};function de(){i.hrGuru||Object.keys(n).forEach(ee)}let pe=m=>{Fe("hrMsg").textContent=m};function ce(m,y){let A=vT(r);m.forEach(_=>_(A)),y&&pe(y),A.commit().catch(_=>pe(_.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+_.code+"). Cuba lagi."))}function R(){let m=new Map(t().map(A=>[A.emel,A])),y=[];for(let[A,_]of n.hrGuru){let E=_.emel&&m.get(_.emel);E&&m.delete(_.emel),y.push({..._,id:A,akses:!!E,aktif:E?!!E.aktif:_.aktif!==!1,lengkap:!0})}for(let A of m.values())y.push({id:A.emel,emel:A.emel,nama:A.nama||A.emel,akses:!0,aktif:!!A.aktif,lengkap:!1});return y.sort((A,_)=>cs(A.nama,_.nama))}let T=[],b=m=>T.find(y=>y.id===m),P=m=>b(m)?.nama||(m?"Guru dipadam":"Belum ditugaskan"),S=()=>[...n.hrKelas].map(([m,y])=>({...y,id:m,hari:y.hari||[]})).sort((m,y)=>cs(m.mula,y.mula)||cs(m.nama,y.nama)),M=(m,y)=>jn(m.mula)<jn(y.tamat)&&jn(y.mula)<jn(m.tamat),v={rendah:"Sekolah rendah",menengah:"Sekolah menengah"},Et=m=>v[m.tahap]?m.tahap:/tingkatan|menengah/i.test(m.nama||"")?"menengah":"rendah",Mt=(m,y)=>(y==="menengah"?m?.kadarM||m?.kadar:m?.kadar||m?.kadarM)||0,oc=m=>De("fP","Kadar bayaran",`<select id="fP">${Object.entries(v).map(([y,A])=>`<option value="${y}"${y===m?" selected":""}>${A}</option>`).join("")}</select>`,"full"),hs=(m,y)=>m.mula===y.mula&&m.tamat===y.tamat,Bs=(m,y)=>m.guru?y.filter(A=>A.id!==m.id&&A.guru===m.guru&&A.hari.some(_=>m.hari.includes(_))&&M(A,m)):[],fr=(m,y)=>Bs(m,y).filter(A=>!hs(A,m)),uc=(m,y)=>Bs(m,y).filter(A=>hs(A,m)),ds=m=>{let y=m.indexOf(" \xB7 ");return y<0?[m,""]:[m.slice(0,y),m.slice(y+3)]},qn=m=>{if(m.length<2)return m[0]||"";let y=m.map(ds),A=y[0][1];if(!A||y.some(E=>E[1].toLowerCase()!==A.toLowerCase()))return m.join(" + ");let _=y.map(E=>E[0].match(/^(.*\S) (\d+)$/));return(_.every(E=>E&&E[1]===_[0][1])?_[0][1]+" "+_.map(E=>E[2]).join(", "):y.map(E=>E[0]).join(", "))+" \xB7 "+A},Ni=(m,y)=>{let A=new Map;for(let _ of EB)for(let E of y)if(E.guru===m&&E.hari.includes(_)){let H=_+" "+E.mula+" "+E.tamat;(A.get(H)||A.set(H,{h:_,mula:E.mula,tamat:E.tamat,K:[]}).get(H)).K.push(E)}return[...A.values()]},ki=(m,y)=>Ni(m,y).map(A=>({...A,C:y.filter(_=>!b(_.guru)?.aktif&&_.guru!==m&&_.hari.length===1&&_.hari[0]===A.h&&hs(_,A)&&!/^private/i.test(_.nama)&&A.K.some(E=>ds(E.nama)[1]&&ds(E.nama)[1].toLowerCase()===ds(_.nama)[1].toLowerCase()))})).filter(A=>A.C.length);function pr(m){let y=new Map;for(let A of m){let _=A.luar||!A.guru?A.id:[A.tarikh,A.guru,A.mula,A.tamat,A.status,A.ganti].join("|");(y.get(_)||y.set(_,[]).get(_)).push(A)}return[...y.values()].map(A=>{let _=A.find(E=>!E.gabung)||A[0];return{..._,utama:_.id,id:A.map(E=>E.id).join(","),nama:qn(A.map(E=>E.nama)),bil:A.length}})}function Kn(m,y=S(),A=null){let _=io(m).getDay(),E=[],H=new Set;A??=[...n.hrSesi].filter(([,oe])=>oe.tarikh===m);let Y=new Map(A),Ee=(oe,X,ye)=>{let we=X?.status?X:ye,Me={id:oe,tarikh:m,kelas:ye?.id||X?.kelas||"",nama:X?.status?X.nama:ye.nama,guru:we.guru||"",mula:we.mula,tamat:we.tamat,luar:!!X?.luar,ganti:X?.ganti||"",tanda:!!X?.status,tahap:Et(we)};Me.status=X?.status||"",Me.jam=X&&X.mula===Me.mula&&X.tamat===Me.tamat?X.jam:bC(Me.mula,Me.tamat),Me.ajar=Me.status==="hadir"||Me.status==="lewat"?Me.guru:Me.status==="tidak"?Me.ganti:"",Me.kadar=X?.kadar&&X.kadarGuru===Me.ajar?X.kadar:Mt(b(Me.ajar),Me.tahap),Me.sen=Me.ajar?Math.round(Me.jam*Me.kadar*100):0,H.add(oe),E.push(Me)};for(let oe of y)if(oe.hari.includes(_)&&(!oe.sejak||oe.sejak<=m)){let X=m+"_"+oe.id;Ee(X,Y.get(X),oe)}for(let[oe,X]of A)!H.has(oe)&&X.status&&Ee(oe,X,null);E.sort((oe,X)=>cs(oe.mula,X.mula)||cs(oe.nama,X.nama));for(let oe of E){let X=oe.ajar?E.filter(ye=>ye.ajar===oe.ajar&&hs(ye,oe)).reduce((ye,we)=>we.kadar>ye.kadar?we:ye):oe;oe.gabung=X===oe?"":X.nama,oe.kira=oe.ajar&&X===oe?oe.jam:0,X!==oe&&(oe.sen=0)}return E}function Oi(m,y){let A=S(),_=new Map,E=[];for(let H of n.hrSesi){let Y=H[1].tarikh;Y>=m&&Y<=y&&(_.get(Y)||_.set(Y,[]).get(Y)).push(H)}for(let H=m;H<=y;H=CB(H,1))E.push(...Kn(H,A,_.get(H)||[]));return E}function $n(m,y,A){let _={...m,...y},E=_.status==="hadir"||_.status==="lewat"?_.guru:_.status==="tidak"?_.ganti:"",H=n.hrSesi.get(m.id),Y=E?H?.kadar&&H.kadarGuru===E?H.kadar:Mt(b(E),_.tahap):0,Ee={tarikh:_.tarikh,kelas:_.kelas,nama:_.nama,guru:_.guru,mula:_.mula,tamat:_.tamat,status:_.status,ganti:_.ganti||"",tahap:_.tahap,jam:_.jam,kadar:Y,kadarGuru:Y?E:"",luar:_.luar};return oe=>oe.set($("hrSesi",m.id),Ee)}let xi=(m,y,A=T.filter(_=>_.aktif||_.id===m))=>`<option value="">${y}</option>`+A.map(_=>`<option value="${se(_.id)}"${_.id===m?" selected":""}>${se(_.nama)}${_.aktif?"":" (tidak aktif)"}</option>`).join("")+(m&&!b(m)?`<option value="${se(m)}" selected>Guru dipadam</option>`:"");function IB(m,y){let A=T.filter(_=>_.aktif&&_.id!==m.guru||_.id===m.ganti);return`<select data-ganti="${se(m.id)}" data-f="ganti${se(m.id)}" aria-label="Guru ganti untuk ${se(m.nama)}, ${vC(m.tarikh)}"><option value="">Tiada guru ganti</option>`+A.map(_=>{let E=y.some(H=>H.id!==m.id&&M(H,m)&&!(hs(H,m)&&H.guru===m.guru)&&(H.ajar===_.id||!H.status&&H.guru===_.id));return`<option value="${se(_.id)}"${_.id===m.ganti?" selected":""}>${se(_.nama)}${E?" (ada kelas lain)":""}</option>`}).join("")+(m.ganti&&!b(m.ganti)?`<option value="${se(m.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let Dn=(m,y)=>`<div class="stat"><b>${m}</b><span>${y}</span></div>`,Jt=(m,y="")=>`<span class="htag ${y}">${m}</span>`,Vt=m=>ST(m.mula)+" \u2013 "+ST(m.tamat),gr=m=>`<p class="card">${m}</p>`,DB={utama(){let m=st(),y=Kn(m),A=S(),{L:_,baki:E}=ps(m.slice(0,7)),H=T.filter(X=>X.aktif),Y=A.filter(X=>!b(X.guru)?.aktif).length,Ee=H.filter(X=>!Mt(X)).length,oe=[];return E&&oe.push([`${E} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"',"Tanda"]),Y&&oe.push([`${Y} kelas perlu guru`,'data-papar="jadual"',"Tugaskan"]),Ee&&oe.push([`${Ee} guru aktif belum ada kadar sejam`,'data-papar="guru"',"Lengkapkan"]),A.length||oe.push(["Belum ada kelas dalam jadual",'data-papar="jadual"',"Tambah kelas"]),`<div class="stats">${Dn(H.length,"guru aktif")}${Dn(y.length,"kelas hari ini")}${Dn(In(Math.round(_.reduce((X,ye)=>X+ye.jam,0)*100)/100),"jam mengajar bulan ini")}${Dn(pn(_.reduce((X,ye)=>X+ye.sen,0)),"bayaran "+Fi(m.slice(0,7))+" setakat ini")}</div>
  <div class="hgrid" style="margin-top:24px">${oe.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${oe.map(([X,ye,we])=>`<div class="hganti hlaku"><span>${X}</span><button class="hpaut" type="button" ${ye}>${we}</button></div>`).join("")}</div></article>`:""}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${pr(y).map(X=>`<div class="hganti hlaku"><div><b>${se(X.nama)}</b><div class="small">${Vt(X)} \xB7 ${se(P(X.guru))}${X.ajar&&X.ajar!==X.guru?", diganti "+se(P(X.ajar)):""}</div></div>${Jt(AC[X.status]||"Belum ditanda",X.status==="hadir"?"ok":X.status==="tidak"?"me":X.status?"am":"")}</div>`).join("")||'<p class="small">Tiada kelas hari ini.</p>'}</div>${y.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':""}</article></div>`},guru(){let m=S(),y=T.filter(E=>E.aktif),A=T.length-y.length,_=T.filter(E=>l==="semua"||E.aktif===(l==="aktif"));return`<div class="stats">${Dn(y.length,"guru aktif")}${Dn(A,"guru tidak aktif")}${Dn(m.length,"kelas")}${Dn(m.filter(E=>!b(E.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([E,H])=>`<button type="button" data-tapis="${E}" data-f="t${E}" aria-pressed="${l===E}">${H}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${_.map(E=>{let H=m.filter(X=>X.guru===E.id),Y=Ni(E.id,m),Ee=Y.reduce((X,ye)=>X+bC(ye.mula,ye.tamat),0),oe=E.aktif?ki(E.id,m):[];return`<article class="hkad"><div class="hkh"><h3>${se(E.nama)}</h3>${E.aktif?Jt("Aktif","ok"):Jt("Tidak aktif")}</div>
   <dl><dt>Subjek</dt><dd>${se(E.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${E.tel?`<a href="tel:${se(E.tel.replace(/[^\d+]/g,""))}">${se(E.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${Mt(E)?E.kadar&&E.kadarM&&E.kadar!==E.kadarM?`Rendah ${pn(Math.round(E.kadar*100))}<br>Menengah ${pn(Math.round(E.kadarM*100))}`:pn(Math.round(Mt(E)*100))+' <span class="small">(rendah dan menengah)</span>':"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${H.length?In(Ee)+" jam seminggu":"Belum ditugaskan"}</dd><dt>App bacaan</dt><dd>${E.akses?se(E.emel):"Tiada"}</dd>${E.catatan?`<dt>Catatan</dt><dd>${se(E.catatan)}</dd>`:""}</dl>
   ${Y.length?`<div>${Y.map(X=>`<div class="hganti hlaku"><div><b>${se(qn(X.K.map(ye=>ye.nama)))}</b><div class="small">${ls[X.h]}, ${Vt(X)}</div></div>${X.K.length>1?Jt("Gabung","am"):""}</div>`).join("")}</div>`:""}
   ${oe.length?`<div class="hcad"><b>Boleh digabung</b>${oe.map(X=>`<div><span>${se(qn([...X.K,...X.C].map(ye=>ye.nama).sort(cs)))}<span class="small">${ls[X.h]}, ${Vt(X)}</span></span><button class="btn sun" type="button" data-gabung="${se(X.C.map(ye=>ye.id).join(","))}" data-g="${se(E.id)}">Gabungkan</button></div>`).join("")}</div>`:""}
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${se(E.id)}">${E.lengkap?"Edit":"Lengkapkan maklumat"}</button>${E.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${se(E.id)}">Tugaskan kelas</button>${E.lengkap?`<button class="btn alt" type="button" data-borang="surat" data-id="${se(E.id)}">Surat pelantikan</button>`:""}`:""}<button class="${E.aktif?"del":"btn"}" type="button" data-status="${se(E.id)}">${E.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${_.length?"":gr(T.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){let m=S(),y=m.filter(A=>!h||(h==="-"?!b(A.guru)?.aktif:A.guru===h));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${T.map(A=>`<option value="${se(A.id)}"${h===A.id?" selected":""}>${se(A.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${y.length?`<div class="hminggu">${EB.map(A=>{let _=y.filter(E=>E.hari.includes(A));return`<div class="hhari${_.length?"":" kos"}"><h3>${ls[A]}</h3>${_.map(E=>{let H=b(E.guru),Y=fr({...E,hari:[A]},m);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${se(E.id)}" aria-label="Edit ${se(E.nama)}, ${ls[A]} ${Vt(E)}, ${se(P(E.guru))}"><span class="small">${Vt(E)}</span><b>${se(E.nama)}</b><span>${se(P(E.guru))}</span>${E.guru&&!H?.aktif||!E.guru?Jt("Perlu guru","me"):""}${Y.length?Jt("Bertindih","me"):""}${uc({...E,hari:[A]},m).length?Jt("Gabungan","am"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:gr(m.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let m=Kn(d),y=pr(m),A=y.filter(E=>!E.status&&b(E.guru)?.aktif).length,_=d>st();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${d}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${d!==st()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${TC(d)}</h2>${_&&m.length?'<p class="small">Tarikh ini belum tiba. Jika guru sudah maklum tidak dapat hadir, tanda Tidak hadir dan pilih guru ganti awal.</p>':""}
  ${A&&!_?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${A} yang belum ditanda sebagai hadir</button></div>`:""}
  ${y.map(E=>`<article class="hrow"><div class="hinfo"><span class="small">${Vt(E)}</span><b>${se(E.nama)}</b><span>${se(P(E.guru))} ${E.bil>1?Jt("Gabung","am"):""}${E.luar?Jt("Luar jadual"):""}${!E.tanda&&!b(E.guru)?.aktif?Jt("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${se(P(E.guru))} untuk ${se(E.nama)}">${Object.entries(AC).map(([H,Y])=>`<button type="button" data-tanda="${H}" data-s="${se(E.id)}" data-f="${H+se(E.id)}" aria-pressed="${E.status===H}"${_&&H!=="tidak"&&H!=="batal"?" disabled":""}>${Y}</button>`).join("")}</div>
   <div class="hlagi">${E.status==="tidak"?`<div><span class="lbl">Guru ganti</span>${IB(E,m)}</div>`:""}${E.gabung?`<p class="small">${se(P(E.ajar))}: kelas gabungan dengan ${se(E.gabung)}. Bayaran dikira sekali sahaja.</p>`:E.ajar?`<div class="hjam"><label class="lbl" for="j${se(E.id)}">Jam dibayar</label><input id="j${se(E.id)}" data-jam="${se(E.utama)}" data-f="j${se(E.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${In(E.jam)}"></div><p class="small">${se(P(E.ajar))}: ${E.kadar?`${In(E.jam)} jam \xD7 ${pn(Math.round(E.kadar*100))} = <b>${pn(E.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||gr("Tiada kelas dalam jadual pada hari ini.")}`},bayar(){let{L:m,baki:y}=ps(),A=[],_=new Date;for(let H=0;H<24;H++){let Y=new Date(_.getFullYear(),_.getMonth()-H,1);A.push(_B(Y).slice(0,7))}let E=m.reduce((H,Y)=>[H[0]+Y.n,H[1]+Y.jam,H[2]+Y.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${A.map(H=>`<option value="${H}"${H===g?" selected":""}>${Fi(H)}</option>`).join("")}</select></div>${m.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${y?`<p class="card"><b>${y} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${m.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${m.map(H=>`<tr><td><b>${se(P(H.id))}</b></td><td>${H.n}</td><td>${H.ganti}</td><td>${In(H.jam)}</td><td><b>${pn(H.sen)}</b>${H.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${se(H.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${E[0]}</td><td>${m.reduce((H,Y)=>H+Y.ganti,0)}</td><td>${In(E[1])}</td><td><b>${pn(E[2])}</b></td><td></td></tr></tfoot></table>`:gr("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam mengajar yang dihadiri \xD7 kadar sejam. Guru yang tidak hadir tidak dibayar bagi sesi itu. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let m=st(),y=Oi(CB(m,-89),m),A=T.filter(E=>E.aktif),_=(E,H)=>H?Math.round(E/H*100)+"%":"\u2013";return`<div class="hbar"><h2 class="hh2">Bintang daripada pelajar</h2>${A.length?'<button class="btn" type="button" data-borang="bintang">Minta bintang pelajar</button>':""}</div>
  <p class="small">Pilih guru, kemudian hulurkan telefon kepada pelajar. Pelajar hanya nampak skrin bintang, dan namanya tidak disimpan.</p>
  ${A.length?`<div class="hgrid">${A.map(E=>{let H=y.filter(we=>we.guru===E.id),Y=H.filter(we=>we.status==="hadir").length,Ee=H.filter(we=>we.status==="lewat").length,oe=H.filter(we=>we.status==="tidak").length,X=y.filter(we=>we.ajar===E.id),ye=uo(E.id);return`<article class="hkad"><h3>${se(E.nama)}</h3>${ye.jum?`<div class="hbtg"><b>${ye.purata.toFixed(1)}</b><div>${cc(ye.purata)}<span class="small">${ye.jum} pelajar menilai</span></div></div>
   <div class="hbar5">${[5,4,3,2,1].map(we=>`<span>${we} \u2605</span><i><u style="width:${ye.n[we-1]/ye.jum*100}%"></u></i><span>${ye.n[we-1]}</span>`).join("")}</div>`:'<p class="small">Belum ada bintang.</p>'}
   <dl class="hn"><dt>Kehadiran</dt><dd>${_(Y+Ee,Y+Ee+oe)}</dd><dt>Tepat masa</dt><dd>${_(Y,Y+Ee)}</dd><dt>Jam mengajar</dt><dd>${In(X.reduce((we,Me)=>we+Me.kira,0))}</dd><dt>Kelas ganti diambil</dt><dd>${X.filter(we=>we.guru!==E.id&&!we.gabung).length}</dd></dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="bintang" data-id="${se(E.id)}">Minta bintang</button>${ye.jum?`<button class="hpaut" type="button" data-borang="rekodB" data-id="${se(E.id)}">Lihat rekod</button>`:""}</div></article>`}).join("")}</div><p class="small">Bintang dikira daripada semua rekod. Kehadiran dan jam mengajar ialah untuk 90 hari lepas. Kelas batal tidak menjejaskan peratus kehadiran.</p>`:gr("Belum ada guru aktif.")}`},tetapan(){let{P:m,T:y}=x(),A=(E,H)=>`<dt>${E}</dt><dd>${H?se(H).replace(/\n/g,"<br>"):'<span class="small">Belum diisi</span>'}</dd>`,_=(E,H,Y,Ee)=>`<article class="hkad"><h3>${E}</h3><p class="small">${H}</p>${Ee}<div class="acts"><button class="btn alt" type="button" data-borang="${Y}">Ubah</button></div></article>`;return`<h2 class="hh2">Tetapan</h2><div class="hgrid">${_("Maklumat pusat","Dipaparkan di atas app dan pada kepala surat.","pusat",`<dl>${A("Nama",m.nama)+A("Alamat",m.alamat)+A("Telefon",m.tel)+A("E-mel",m.emel)+A("Laman web",m.web)+A("No. daftar",m.daftar)}</dl>`)}
  ${_("Surat pelantikan","Penandatangan dan butiran asas bagi setiap surat.","penanda",`<dl>${A("Ditandatangani oleh",y.nama)+A("Jawatan",y.jawatan)+A("Jawatan tutor",y.jawatanT)+A("Rujukan",Li(y))}</dl>`)}
  ${_("Terma pelantikan","Dimasukkan dalam setiap surat baharu.","terma",`<ol class="hterma">${y.terma.map(E=>`<li>${se(E)}</li>`).join("")}</ol>`)}</div>
  <p class="small">Perubahan digunakan untuk surat baharu. Surat yang sudah dimuat turun tidak berubah.</p>`}},Li=m=>`${m.awalan}/${st().slice(0,4)}/${String((m.bil||0)+1).padStart(3,"0")}`,uo=m=>{let y=[0,0,0,0,0];for(let _ of n.hrPrestasi.values())_.guru===m&&_.n?.forEach((E,H)=>y[H]+=E);let A=y.reduce((_,E)=>_+E,0);return{n:y,jum:A,purata:A?y.reduce((_,E,H)=>_+E*(H+1),0)/A:0}},cc=m=>`<span class="hstar" role="img" aria-label="${m.toFixed(1)} daripada 5 bintang" style="--p:${m*20}%">\u2605\u2605\u2605\u2605\u2605</span>`,$e=null;function _t(m){$e={id:mB(),guru:m,tarikh:st(),n:[0,0,0,0,0],pilih:0,terima:!1},lc();let y=Fe("hrBtg");y.open||y.showModal()}let fs=(m,y)=>{let A={guru:m.guru,tarikh:m.tarikh,n:[...m.n]};ce([_=>_.set($("hrPrestasi",m.id),A)],y)};function lc(){let m=$e;Fe("hrBtg").innerHTML=`<div class="bisi">${m.terima?'<div class="bbesar" aria-hidden="true">\u2605</div><h2 id="hrBtgH">Terima kasih!</h2><p>Hulurkan telefon kepada pelajar seterusnya.</p><button class="btn sun" type="button" data-b="lagi">Pelajar seterusnya</button>':`<h2 id="hrBtgH">Adakah anda suka belajar dengan ${se(P(m.guru))}?</h2><div class="bpilih" role="group" aria-label="Pilih bintang">${RT.map((y,A)=>`<button type="button" data-b="${A+1}" class="${A<m.pilih?"on":""}" aria-pressed="${m.pilih===A+1}" aria-label="${A+1} bintang, ${y}">\u2605</button>`).join("")}</div><p class="bnama" role="status">${m.pilih?RT[m.pilih-1]:"Tekan bintang"}</p><button class="btn sun" type="button" data-b="hantar"${m.pilih?"":" disabled"}>Hantar</button>`}</div>
  <div class="bkaki"><span>${m.n.reduce((y,A)=>y+A,0)} pelajar sudah menilai</span><button type="button" data-b="keluar">Tekan lama untuk keluar</button></div>`}{let m=Fe("hrBtg"),y=0,A=()=>{clearTimeout(y),y=0},_=()=>{y||(y=setTimeout(()=>{y=0;let E=$e,H=E.n.reduce((Y,Ee)=>Y+Ee,0);$e=null,m.close(),H&&fs(E,`${H} penilaian pelajar disimpan.`),Gt()},1500))};m.addEventListener("click",E=>{let H=E.target.closest("[data-b]")?.dataset.b,Y=$e;if(!(!Y||!H||H==="keluar")){if(H==="lagi")Y.terima=!1,Y.pilih=0;else if(H==="hantar"){if(!Y.pilih||Y.terima)return;Y.n[Y.pilih-1]++,Y.terima=!0,fs(Y)}else Y.pilih=+H;lc(),m.querySelector(Y.terima?"[data-b=lagi]":`[data-b="${Y.pilih||1}"]`)?.focus()}}),m.addEventListener("pointerdown",E=>{E.target.closest("[data-b=keluar]")&&_()});for(let E of["pointerup","pointercancel","pointerleave","keyup"])m.addEventListener(E,A);m.addEventListener("keydown",E=>{(E.key==="Enter"||E.key===" ")&&E.target.closest("[data-b=keluar]")&&_()}),m.addEventListener("contextmenu",E=>E.preventDefault()),m.addEventListener("cancel",E=>E.preventDefault()),m.addEventListener("close",()=>{$e&&m.showModal()})}let Fi=m=>SC[+m.slice(5)-1]+" "+m.slice(0,4);function ps(m=g){let y=st(),A=m+"-01",_=io(A),E=_B(new Date(_.getFullYear(),_.getMonth()+1,0)),H=Oi(A,E<y?E:y),Y=new Map;for(let oe of H)if(oe.ajar){let X=Y.get(oe.ajar)||Y.set(oe.ajar,{id:oe.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(oe.ajar);if(X.S.push(oe),oe.gabung)continue;X.n++,X.jam+=oe.kira,X.sen+=oe.sen,oe.ajar!==oe.guru&&X.ganti++,oe.kadar||X.tiada++}let Ee=pr(H.filter(oe=>!oe.status&&oe.tarikh<y));return{L:[...Y.values()].sort((oe,X)=>cs(P(oe.id),P(X.id))),baki:Ee.length,pertama:Ee[0]?.tarikh}}let Gt=()=>{clearTimeout(p),p=setTimeout(zt,30)};function zt(){if(!document.documentElement.hasAttribute("data-masuk"))return;T=R();let m=Object.values(s).find(_=>_.ralat),y=Object.values(s).some(_=>!_.ok);Fe("hrStat").textContent=m?"Data guru tidak dapat dibaca ("+m.ralat+"). Buka semula app.":y?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",Fe("hrPusat").textContent=x().P.nama,Fe("hrGear").setAttribute("aria-current",c==="tetapan"?"page":"false"),Fe("hrTab").innerHTML=PT.filter(([_])=>_!=="tetapan").map(([_,E])=>`<button type="button" data-papar="${_}" data-f="p${_}" ${c===_?'aria-current="page"':""}>${E}</button>`).join("");{let _=document.querySelector("#hrTab [aria-current]"),E=Fe("hrTab");_&&E.scrollWidth>E.clientWidth&&(E.scrollLeft=_.offsetLeft-(E.clientWidth-_.offsetWidth)/2)}let A=document.activeElement?.dataset?.f;Fe("hrIsi").innerHTML=DB[c](),A&&[...document.querySelectorAll("#guru [data-f]")].find(_=>_.dataset.f===A)?.focus({preventScroll:!0})}let De=(m,y,A,_="")=>`<div class="${_}"><label class="lbl" for="${m}">${y}</label>${A}</div>`,co=m=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${EB.map(y=>`<label><input type="checkbox" name="hari" value="${y}"${m.includes(y)?" checked":""}><span>${ls[y]}</span></label>`).join("")}</fieldset>`;function Wt(m,y,A,_=""){I=A,Fe("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${m}</h2><div class="grid2">${y}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${A?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${A?"Batal":"Tutup"}</button>${_}</div></form>`,Fe("hrDlg").open||Fe("hrDlg").showModal()}let me=m=>Fe(m).value.trim(),Mi=(m,y,A=2)=>`<textarea id="${m}" rows="${A}" maxlength="3000">${se(y)}</textarea>`,bt=(m,y,A="")=>`<input id="${m}" maxlength="120" value="${se(y)}" ${A}>`,mr=(m,y)=>ce([A=>A.set($("hrTetapan","surat"),{...n.hrTetapan.get("surat"),...m})],y),Vi={guru(m){let y=b(m)||{aktif:!0},A=m&&y.lengkap&&!y.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrPrestasi.values()].some(_=>_.guru===m||_.ganti===m);Wt(m?"Maklumat guru":"Tambah guru",De("fN","Nama guru",`<input id="fN" required maxlength="60" value="${se(y.nama)}">`,"full")+De("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${se(y.tel)}" placeholder="Contoh: 0123456789">`)+De("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${se(y.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+De("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${se(y.mula)}">`,"full")+[["fK","Kadar sejam sekolah rendah (RM)",y.kadar,25],["fKM","Kadar sejam sekolah menengah (RM)",y.kadarM,35]].map(([_,E,H,Y])=>De(_,E,`<input id="${_}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${H||""}" placeholder="Contoh: ${Y}">`)).join("")+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'+De("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${se(y.emel)}"${y.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(y.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>')+De("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${se(y.catatan)}</textarea>`,"full"),()=>{let _=me("fN"),E=me("fE").toLowerCase(),H=!!Fe("fA")?.checked;if(!_)return"Isi nama guru.";if(E&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(E))return"E-mel tidak lengkap.";if(H&&!E)return"Isi e-mel Google untuk membenarkan log masuk.";if(E&&T.some(X=>X.id!==m&&X.emel===E))return"E-mel ini sudah digunakan oleh guru lain.";if(H&&E===e)return"Ini akaun utama. Ia sudah ada akses.";let Y={};for(let X of["ic","alamat","namaPenuh","rujukan"])y[X]&&(Y[X]=y[X]);let Ee={...Y,nama:_,tel:me("fT"),kadar:Math.round((+me("fK")||0)*100)/100,kadarM:Math.round((+me("fKM")||0)*100)/100,subjek:me("fS"),mula:me("fM"),emel:E,catatan:me("fC"),aktif:y.aktif},oe=[X=>X.set($("hrGuru",m||mB()),Ee)];(H||y.akses&&_!==y.nama)&&oe.push(X=>X.set(Ri(r,"guru",E),{nama:_,aktif:y.aktif})),ce(oe,`Maklumat ${_} disimpan.`+(H?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${E}.`:"")),m||(l="aktif")},A?`<button class="del" type="button" data-padam="hrGuru" data-id="${se(m)}">Padam guru</button>`:"")},pusat(){let{P:m}=x();Wt("Maklumat pusat",De("fN","Nama pusat",bt("fN",m.nama,"required"),"full")+De("fA","Alamat",Mi("fA",m.alamat,3),"full")+De("fT","Telefon",bt("fT",m.tel,'type="tel"'))+De("fE","E-mel (pilihan)",bt("fE",m.emel,'type="email"'))+De("fW","Laman web (pilihan)",bt("fW",m.web))+De("fD","No. pendaftaran (pilihan)",bt("fD",m.daftar)),()=>{if(!me("fN"))return"Isi nama pusat.";ce([y=>y.set($("hrTetapan","pusat"),{nama:me("fN"),alamat:me("fA"),tel:me("fT"),emel:me("fE"),web:me("fW"),daftar:me("fD")})],"Maklumat pusat disimpan.")})},penanda(){let{T:m}=x();Wt("Surat pelantikan",De("fN","Nama penandatangan",bt("fN",m.nama),"full")+De("fJ","Jawatan penandatangan",bt("fJ",m.jawatan,"required"))+De("fT","Jawatan tutor",bt("fT",m.jawatanT,"required"))+De("fR","Awalan rujukan",bt("fR",m.awalan,"required"),"full")+'<p class="small full" style="margin:0">Tahun dan nombor surat ditambah sendiri selepas awalan.</p>',()=>{if(!me("fJ")||!me("fT")||!me("fR"))return"Lengkapkan jawatan dan awalan rujukan.";mr({nama:me("fN"),jawatan:me("fJ"),jawatanT:me("fT"),awalan:me("fR").replace(/\/+$/,"")},"Tetapan surat disimpan.")})},terma(){let{T:m}=x();Wt("Terma pelantikan",De("fX","Satu baris untuk satu terma",Mi("fX",m.terma.join(`
`),12),"full")+'<p class="small full" style="margin:0">Kosongkan semua untuk kembali kepada terma asal.</p>',()=>mr({terma:me("fX").split(`
`).map(y=>y.trim()).filter(Boolean)},"Terma disimpan."))},surat(m){let y=b(m),{P:A,T:_}=x(),E=Ni(m,S()),H=[!A.alamat&&"alamat pusat",!A.tel&&"telefon pusat",!_.nama&&"nama penandatangan"].filter(Boolean);kT().catch(()=>{}),Wt("Surat pelantikan: "+se(y.nama),De("uN","Nama penuh tutor",bt("uN",y.namaPenuh||y.nama,"required"),"full")+De("uI","No. kad pengenalan (pilihan)",bt("uI",y.ic,'inputmode="numeric"'))+De("uJ","Jawatan",bt("uJ",_.jawatanT,"required"))+De("uA","Alamat tutor (pilihan)",Mi("uA",y.alamat),"full")+De("uM","Mula bertugas",`<input id="uM" type="date" required value="${se(y.mula||st())}">`)+De("uH","Tamat (pilihan)",'<input id="uH" type="date">')+De("uT","Tarikh surat",`<input id="uT" type="date" required value="${st()}">`)+De("uR","No. rujukan",bt("uR",y.rujukan||Li(_),"required"))+(E.length?`<label class="full hcek"><input type="checkbox" id="uK" checked><span>Sertakan jadual kelas (${E.length} sesi seminggu)</span></label>`:"")+(H.length?`<p class="card full" style="margin:0">Belum diisi: ${H.join(", ")}. <button class="hpaut" type="button" data-papar="tetapan">Buka Tetapan</button></p>`:""),()=>{let Y=Mt(y);if(!Y)return"Kadar sejam guru ini belum diisi. Isi dahulu di Edit.";let Ee=me("uM"),oe=me("uH");if(!me("uN")||!me("uJ")||!me("uR")||!Ee||!me("uT"))return"Lengkapkan nama, jawatan, tarikh dan rujukan.";if(oe&&oe<Ee)return"Tarikh tamat mesti selepas tarikh mula.";let X=we=>pn(Math.round(we*100))+" sejam",ye={pusat:A.nama,alamatP:A.alamat.replace(/[\s,]*\n\s*/g,", "),telP:A.tel,emelP:A.emel,webP:A.web,daftar:A.daftar,tt:_.nama,ttJ:_.jawatan,terma:_.terma,ruj:me("uR"),tarikh:me("uT"),nama:me("uN"),ic:me("uI"),alamat:me("uA"),jawatan:me("uJ"),mula:Ee,tamat:oe,subjek:y.subjek,kadar:y.kadar&&y.kadarM&&y.kadar!==y.kadarM?[["Kadar sekolah rendah",X(y.kadar)],["Kadar sekolah menengah",X(y.kadarM)]]:[["Kadar bayaran",X(Y)]],kelas:Fe("uK")?.checked?E.map(we=>[ls[we.h],Vt(we),qn(we.K.map(Me=>Me.nama))]):[]};ce([we=>we.update($("hrGuru",m),{namaPenuh:ye.nama,ic:ye.ic,alamat:ye.alamat,rujukan:ye.ruj}),...y.rujukan?[]:[we=>we.set($("hrTetapan","surat"),{...n.hrTetapan.get("surat"),bil:(_.bil||0)+1})]],"Menyediakan surat\u2026"),kT().then(we=>gs(`Surat pelantikan ${ye.nama.replace(/[^\p{L}\p{N} ]/gu,"")}.pdf`,DP(we,ye),"application/pdf")).catch(()=>pe("Surat tidak dapat dibuat. Semak internet, kemudian cuba lagi."))}),Fe("hrForm").querySelector("[type=submit]").textContent="Muat turun PDF"},tugas(m){let y=b(m),A=S();if(!A.length){Vi.kelas("",m);return}Wt("Tugaskan kelas kepada "+se(y.nama),`<p class="small full" style="margin:0">Kelas pada hari dan masa yang sama menjadi kelas gabung, dan dibayar sekali.</p><fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${A.map(_=>`<label class="hcek"><input type="checkbox" name="kls" value="${se(_.id)}"${_.guru===m?" checked":""}><span><b>${se(_.nama)}</b><br><span class="small">${EB.filter(E=>_.hari.includes(E)).map(E=>ls[E]).join(", ")}, ${Vt(_)}${_.guru===m?"":" \xB7 kini: "+se(P(_.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${se(m)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let _=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(Y=>Y.value)),E=A.filter(Y=>_.has(Y.id)!==(Y.guru===m)),H=A.map(Y=>({...Y,guru:_.has(Y.id)?m:Y.guru===m?"":Y.guru}));for(let Y of H)if(Y.guru===m){let Ee=fr(Y,H)[0];if(Ee)return`Masa bertindih: ${Y.nama} dan ${Ee.nama}.`}E.length&&ce(E.map(Y=>Ee=>Ee.update($("hrKelas",Y.id),{guru:_.has(Y.id)?m:""})),`Tugasan kelas ${y.nama} dikemas kini.`)})},kelas(m,y=""){let A=S().find(_=>_.id===m)||{hari:[],guru:y||(h==="-"?"":h),mula:"20:00",tamat:"21:00",sejak:st()};Wt(m?"Edit kelas":"Tambah kelas",De("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${se(A.nama)}" placeholder="Contoh: Phonics A">`,"full")+De("fG","Guru",`<select id="fG">${xi(A.guru,"Belum ditugaskan")}</select>`,"full")+oc(Et(A))+co(A.hari)+De("fM","Masa mula",`<input id="fM" type="time" required value="${A.mula}">`)+De("fT","Masa tamat",`<input id="fT" type="time" required value="${A.tamat}">`)+De("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${se(A.sejak)}">`)+(m?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let _={nama:me("fN"),guru:me("fG"),tahap:me("fP"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(Y=>+Y.value),mula:me("fM"),tamat:me("fT"),sejak:me("fS")};if(!_.nama)return"Isi nama kelas.";if(!_.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(jn(_.tamat)<=jn(_.mula))return"Masa tamat mesti selepas masa mula.";let E=fr({..._,id:m},S())[0];if(E)return`${P(_.guru)} sudah ada kelas ${E.nama} pada masa ini (${Vt(E)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;let H=uc({..._,id:m},S());ce([Y=>Y.set($("hrKelas",m||mB()),_)],`Kelas ${_.nama} disimpan.`+(H.length?` Kelas gabungan dengan ${H.map(Y=>Y.nama).join(", ")}, bayaran dikira sekali.`:"")),h="",o("jadual")},m?`<button class="del" type="button" data-padam="hrKelas" data-id="${se(m)}">Padam kelas</button>`:"")},luar(){Wt("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+De("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+De("fG","Guru yang mengajar",`<select id="fG" required>${xi("","Pilih guru")}</select>`,"full")+oc("rendah")+De("fD","Tarikh",`<input id="fD" type="date" required max="${st()}" value="${d>st()?st():d}">`,"full")+De("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+De("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let m=me("fD"),y=me("fM"),A=me("fT"),_=me("fG");if(!me("fN")||!_||!m)return"Lengkapkan semua maklumat.";if(m>st())return"Pilih hari ini atau tarikh yang sudah lepas.";if(jn(A)<=jn(y))return"Masa tamat mesti selepas masa mula.";W(m);let E={id:m+"_x"+mB(),tarikh:m,kelas:"",nama:me("fN"),guru:_,tahap:me("fP"),mula:y,tamat:A,luar:!0,ganti:"",jam:bC(y,A)};ce([$n(E,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),d=m})},bintang(m){Wt("Minta bintang pelajar",'<p class="small full" style="margin:0">Selepas tekan "Mula", hulurkan telefon kepada pelajar seorang demi seorang. Untuk keluar, tekan lama butang di bawah skrin.</p>'+De("fG","Guru yang dinilai",`<select id="fG" required>${xi(m,"Pilih guru")}</select>`,"full"),()=>{let y=me("fG");if(!y)return"Pilih guru.";pe(""),setTimeout(()=>_t(y))}),Fe("hrForm").querySelector("[type=submit]").textContent="Mula"},rekodB(m){Wt("Rekod bintang: "+se(P(m)),`<div class="full">${[...n.hrPrestasi].filter(([,y])=>y.guru===m).sort((y,A)=>cs(A[1].tarikh,y[1].tarikh)).map(([y,A])=>{let _=A.n.reduce((E,H)=>E+H,0);return`<div class="hganti"><div><b>${TC(A.tarikh)}</b><div class="small">${_} pelajar \xB7 purata ${(A.n.reduce((E,H,Y)=>E+H*(Y+1),0)/_).toFixed(1)}</div></div><div class="hka"><button class="del" type="button" data-padam="hrPrestasi" data-id="${se(y)}">Padam</button></div></div>`}).join("")}</div>`,null)}};Fe("hrDlg").addEventListener("submit",m=>{m.preventDefault();let y=I?.();if(y){Fe("hrErr").textContent=y;return}Fe("hrDlg").close(),Gt()});let Gi=m=>Kn(m.slice(0,10)).find(y=>y.id===m),Tn=m=>m.split(",").map(Gi).filter(Boolean),Ui=(m,y)=>m.dataset.sure?!0:(m.dataset.sure=1,m.textContent=y,!1);async function gs(m,y,A){let _=document.createElement("a");_.href=URL.createObjectURL(new Blob([y],{type:A})),_.download=m,document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),6e4),pe(m+" dimuat turun.")}function hc(){let m=_=>{let E=String(_??"");return/^[=+\-@\t\r]/.test(E)&&(E="'"+E),'"'+E.replace(/"/g,'""')+'"'},{L:y}=ps(),A=[["Guru","Tarikh","Kelas","Kadar bayaran","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)","Catatan"]];for(let _ of y){for(let E of _.S)A.push([P(_.id),E.tarikh,E.nama,v[E.tahap],E.mula+" - "+E.tamat,E.ajar!==E.guru?"Ya, ganti "+P(E.guru):"",In(E.kira),E.kadar.toFixed(2),(E.sen/100).toFixed(2),E.gabung?"Gabungan dengan "+E.gabung:""]);A.push([P(_.id),"JUMLAH","","","","",In(_.jam),"",(_.sen/100).toFixed(2),""])}gs(`bayaran-guru-${g}.csv`,"\uFEFF"+A.map(_=>_.map(m).join(",")).join(`\r
`),"text/csv;charset=utf-8")}Fe("guru").addEventListener("click",m=>{let y=m.target.closest("button");if(!y||y.type==="submit")return;let A=y.dataset;if("tutup"in A){Fe("hrDlg").close();return}if(A.borang){Vi[A.borang](A.id||"",A.g);return}if(A.papar){Fe("hrDlg").open&&Fe("hrDlg").close(),pe(""),A.papar==="hadir"&&(d=st()),o(A.papar);return}if(A.tapis){l=A.tapis,zt();return}if(A.hari){d=A.hari==="0"?st():CB(d,+A.hari),W(d),pe(""),zt();return}if(A.status){let _=b(A.status);if(_.aktif&&!Ui(y,_.akses?"Pasti? Akses app bacaan juga dihentikan":"Pasti nyahaktifkan?"))return;let E=[],H=!_.aktif;_.lengkap&&E.push(Ee=>Ee.update($("hrGuru",_.id),{aktif:H})),_.akses&&E.push(Ee=>Ee.set(Ri(r,"guru",_.emel),{nama:_.nama,aktif:H}));let Y=S().filter(Ee=>Ee.guru===_.id).length;ce(E,H?`${_.nama} kini aktif.`:`${_.nama} kini tidak aktif.`+(Y?` ${Y} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(A.padam){if(!Ui(y,"Pasti padam?"))return;ce([_=>_.delete($(A.padam,A.id))],"Rekod dipadam."),Fe("hrDlg").open&&Fe("hrDlg").close();return}if(A.gabung){let _=A.gabung.split(","),E=_.map(H=>n.hrKelas.get(H)).filter(Boolean);if(E.length!==_.length)return;ce(_.map(H=>Y=>Y.update($("hrKelas",H),{guru:A.g})),`Digabungkan untuk ${P(A.g)}: ${E.map(H=>H.nama).join(", ")}. Bayaran dikira sekali.`);return}if(A.tanda){let _=Tn(A.s),E=_[0],H=qn(_.map(Ee=>Ee.nama));if(!E)return;let Y=E.tanda&&E.status===A.tanda;if(Y&&E.luar){if(!Ui(y,"Padam sesi ini?"))return;ce([Ee=>Ee.delete($("hrSesi",E.id))],"Sesi luar jadual dipadam.");return}if(!E.guru&&(A.tanda==="hadir"||A.tanda==="lewat")){pe("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}ce(_.map(Ee=>$n(Ee,{status:Y?"":A.tanda})),Y?`Tanda untuk ${H} dibuang.`:`${H}: ${AC[A.tanda]}.`);return}if(y.id==="hSemua"){let _=Kn(d).filter(E=>!E.status&&b(E.guru)?.aktif);_.length&&ce(_.map(E=>$n(E,{status:"hadir"})),`${pr(_).length} sesi ditanda hadir.`);return}if(y.id==="hBaki"){let _=ps(c==="utama"?st().slice(0,7):g).pertama;_&&(d=_,o("hadir"));return}if(y.id==="hCsv"){hc();return}if(A.butir){let _=ps().L.find(E=>E.id===A.butir);_&&Wt(`${se(P(_.id))}, ${Fi(g)}`,`<div class="full">${_.S.map(E=>`<div class="hganti"><div><b>${se(E.nama)}</b><div class="small">${TC(E.tarikh)}, ${Vt(E)}${E.ajar!==E.guru?" \xB7 ganti "+se(P(E.guru)):""}</div></div><div class="hka">${E.gabung?'<div class="small">Gabungan,<br>dikira sekali</div>':`<b>${pn(E.sen)}</b><div class="small">${In(E.jam)} jam \xD7 ${pn(Math.round(E.kadar*100))}</div>`}</div></div>`).join("")}<div class="hganti"><b>Jumlah (${In(_.jam)} jam)</b><b>${pn(_.sen)}</b></div></div>`,null)}}),Fe("guru").addEventListener("change",m=>{let y=m.target,A=y.dataset;if(y.id==="hjG")h=y.value,zt();else if(y.id==="hbB")g=y.value,W(g+"-01"),zt();else if(y.id==="hhT")y.value&&(d=y.value,W(d),pe(""),zt());else if(A.ganti){let _=Tn(A.ganti),E=qn(_.map(H=>H.nama));_.length&&ce(_.map(H=>$n(H,{ganti:y.value})),y.value?`${P(y.value)} menggantikan ${E} pada ${vC(_[0].tarikh)}.`:`Guru ganti untuk ${E} dibuang.`)}else if(A.jam){let _=Gi(A.jam),E=parseFloat(y.value);if(!_||!(E>=0&&E<=24)){pe("Jam mesti antara 0 hingga 24."),zt();return}ce([$n(_,{jam:Math.round(E*100)/100})],`Jam dibayar untuk ${_.nama} disimpan.`)}});let ms=()=>{de(),zt()};return addEventListener("hashchange",()=>{let m=a();m!==c&&(c=m,pe(""),Fe("hrDlg").close(),zt(),scrollTo(0,0))}),document.addEventListener("visibilitychange",()=>{document.hidden||Gt()}),addEventListener("online",Gt),addEventListener("offline",Gt),{tengok:ms,lukis:Gt,pend:()=>Object.values(s).some(m=>m.pend),henti(){Object.values(i).forEach(m=>m());for(let m in i)delete i[m]}}}var TP={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},FT=ud(TP,"pengurusan-guru"),PC=jd(FT),ic=pC(FT,{localCache:DT({tabManager:TT()})}),$t=r=>document.getElementById(r),MT=document.documentElement,RC="pengurusanGuru_akaun",wB={get(){try{return localStorage.getItem(RC)}catch{return null}},set(r){try{r?localStorage.setItem(RC,r):localStorage.removeItem(RC)}catch{}}},ao="",xT=[],ac=null,oo=null;function yB(r,{login:e=!1,out:t=!1,again:n=!1}={}){MT.removeAttribute("data-masuk"),$t("gTxt").textContent=r,$t("gIn").hidden=!e,$t("gOut").hidden=!t,$t("gAgain").hidden=!n}var bP={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};$t("gIn").onclick=async()=>{$t("gErr").textContent="";try{{let r=new Rs;r.setCustomParameters({prompt:"select_account"}),await Hd(PC,r)}}catch(r){$t("gErr").textContent=bP[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};$t("gAgain").onclick=()=>location.reload();async function AP(){if(oo?.pend()&&!$t("outBtn").dataset.sure){$t("outBtn").dataset.sure=1,$t("hrMsg").textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}ac?.(),oo?.henti(),wB.set(null),await Vd(PC);try{await mC(ic),await gC(ic)}catch{}location.reload()}$t("gOut").onclick=$t("outBtn").onclick=AP;function vP(){ac?.(),ac=null,oo?.henti(),wB.set(null),yB(ao+" tiada akses. App ini hanya untuk akaun utama pusat.",{out:!0,again:!0})}function LT(){ac||(MT.setAttribute("data-masuk",""),$t("akaun").textContent=ao,wB.set(ao),oo??=OT({db:ic,me:ao,akses:()=>xT}),ac=gB(Xu(ic,"guru"),r=>{xT=r.docs.map(e=>({emel:e.id,...e.data()})),oo.lukis()},()=>{}),oo.tengok())}Md(PC,async r=>{if(!r){yB("Log masuk dengan akaun utama pusat.",{login:!0});return}ao=(r.email||"").toLowerCase();let e=wB.get()===ao;e?LT():yB("Menyemak akses\u2026",{out:!0});try{if((await bT(Ri(ic,"sistem","utama"))).metadata.fromCache)throw{code:"unavailable"};LT()}catch(t){t.code==="permission-denied"?vP():e||yB('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});})();
