(()=>{var iE=()=>{};/**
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
 */var uE=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},c0=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},cE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,f=(i&3)<<4|o>>4,p=(o&15)<<2|l>>6,C=l&63;c||(C=64,a||(p=64)),n.push(t[h],t[f],t[p],t[C])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(uE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):c0(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let f=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||f==null)throw new cB;let p=i<<2|o>>4;if(n.push(p),l!==64){let C=o<<4&240|l>>2;if(n.push(C),f!==64){let g=l<<6&192|f;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},cB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},l0=function(r){let e=uE(r);return cE.encodeByteArray(e,!0)},hB=function(r){return l0(r).replace(/\./g,"")},Gu=function(r){try{return cE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function BB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var h0=()=>BB().__FIREBASE_DEFAULTS__,B0=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},f0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,d0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,aE=new Set;function oB(r){aE.has(r)||(aE.add(r),console.warn(`[@firebase/util] ${r}`))}function p0(r){if(typeof r!="string")return!1;let e=d0.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function g0(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(oB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!f0.test(t))oB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];p0(s)||(oB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var m0=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Gu(r[1]);return e?g0(JSON.parse(e)):void 0},Uu=()=>{try{return iE()||h0()||B0()||m0()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},lE=r=>Uu()?.emulatorHosts?.[r];var fB=()=>Uu()?.config,dB=r=>Uu()?.[`_${r}`];/**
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
 */var ti=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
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
 */function xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function hE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(xe())}function BE(){let r=Uu()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function fE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function dE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function pE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function gE(){let r=xe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function pB(){return!BE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function gB(){return!BE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Hu(){try{return typeof indexedDB=="object"}catch{return!1}}function mE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var C0="FirebaseError",Tt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=C0,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Nn.prototype.create)}},Nn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?E0(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new Tt(s,o,n)}};function E0(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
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
 */function CE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function tn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(oE(i)&&oE(a)){if(!tn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function oE(r){return r!==null&&typeof r=="object"}/**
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
 */function ni(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function ri(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function si(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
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
 */function EE(r,e){let t=new lB(r,e);return t.subscribe.bind(t)}var lB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");_0(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=uB),s.error===void 0&&(s.error=uB),s.complete===void 0&&(s.complete=uB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function _0(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function uB(){}/**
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
 */var kP=14400*1e3;/**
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
 */function Pe(r){return r&&r._delegate?r._delegate:r}/**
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
 */function zr(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function qu(r){return(await fetch(r,{credentials:"include"})).ok}/**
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
 */var Ht=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Wr="[DEFAULT]";/**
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
 */var mB=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new ti;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(w0(e))try{this.getOrInitializeService({instanceIdentifier:Wr})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Wr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Wr){return this.instances.has(e)}getOptions(e=Wr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:y0(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Wr){return this.component?this.component.multipleInstances?e:Wr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function y0(r){return r===Wr?void 0:r}function w0(r){return r.instantiationMode==="EAGER"}/**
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
 */var ju=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new mB(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var _E;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(_E||(_E={}));var yE;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(yE||(yE={}));/**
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
 */var D0=[],fe;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(fe||(fe={}));var I0={debug:fe.DEBUG,verbose:fe.VERBOSE,info:fe.INFO,warn:fe.WARN,error:fe.ERROR,silent:fe.SILENT},T0=fe.INFO,A0={[fe.DEBUG]:"log",[fe.VERBOSE]:"log",[fe.INFO]:"info",[fe.WARN]:"warn",[fe.ERROR]:"error"},b0=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=A0[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},ir=class{constructor(e){this.name=e,this._logLevel=T0,this._logHandler=b0,this._userLogHandler=null,D0.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?I0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,fe.DEBUG,...e),this._logHandler(this,fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,fe.VERBOSE,...e),this._logHandler(this,fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,fe.INFO,...e),this._logHandler(this,fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,fe.WARN,...e),this._logHandler(this,fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,fe.ERROR,...e),this._logHandler(this,fe.ERROR,...e)}};var v0=(r,e)=>e.some(t=>r instanceof t),wE,DE;function S0(){return wE||(wE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function R0(){return DE||(DE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var IE=new WeakMap,EB=new WeakMap,TE=new WeakMap,CB=new WeakMap,yB=new WeakMap;function P0(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Bn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&IE.set(t,r)}).catch(()=>{}),yB.set(e,r),e}function N0(r){if(EB.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});EB.set(r,e)}var _B={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return EB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||TE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Bn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function AE(r){_B=r(_B)}function O0(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Ku(this),e,...t);return TE.set(n,e.sort?e.sort():[e]),Bn(n)}:R0().includes(r)?function(...e){return r.apply(Ku(this),e),Bn(IE.get(this))}:function(...e){return Bn(r.apply(Ku(this),e))}}function x0(r){return typeof r=="function"?O0(r):(r instanceof IDBTransaction&&N0(r),v0(r,S0())?new Proxy(r,_B):r)}function Bn(r){if(r instanceof IDBRequest)return P0(r);if(CB.has(r))return CB.get(r);let e=x0(r);return e!==r&&(CB.set(r,e),yB.set(e,r)),e}var Ku=r=>yB.get(r);function vE(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=Bn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Bn(a.result),c.oldVersion,c.newVersion,Bn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var k0=["get","getKey","getAll","getAllKeys","count"],F0=["put","add","delete","clear"],wB=new Map;function bE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(wB.get(e))return wB.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=F0.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||k0.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return wB.set(e,i),i}AE(r=>({...r,get:(e,t,n)=>bE(e,t)||r.get(e,t,n),has:(e,t)=>!!bE(e,t)||r.has(e,t)}));/**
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
 */var IB=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(L0(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function L0(r){return r.getComponent()?.type==="VERSION"}var TB="@firebase/app",SE="0.16.8";/**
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
 */var fn=new ir("@firebase/app"),V0="@firebase/app-compat",M0="@firebase/analytics-compat",G0="@firebase/analytics",U0="@firebase/app-check-compat",H0="@firebase/app-check",q0="@firebase/auth",j0="@firebase/auth-compat",K0="@firebase/crashlytics",J0="@firebase/database",z0="@firebase/data-connect",W0="@firebase/database-compat",Q0="@firebase/functions",$0="@firebase/functions-compat",Y0="@firebase/installations",X0="@firebase/installations-compat",Z0="@firebase/messaging",eA="@firebase/messaging-compat",tA="@firebase/performance",nA="@firebase/performance-compat",rA="@firebase/remote-config",sA="@firebase/remote-config-compat",iA="@firebase/storage",aA="@firebase/storage-compat",oA="@firebase/firestore",uA="@firebase/ai",cA="@firebase/firestore-compat",lA="firebase",hA="13.5.0";/**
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
 */var zu="[DEFAULT]",BA={[TB]:"fire-core",[V0]:"fire-core-compat",[G0]:"fire-analytics",[M0]:"fire-analytics-compat",[H0]:"fire-app-check",[U0]:"fire-app-check-compat",[q0]:"fire-auth",[j0]:"fire-auth-compat",[K0]:"fire-cls",[J0]:"fire-rtdb",[z0]:"fire-data-connect",[W0]:"fire-rtdb-compat",[Q0]:"fire-fn",[$0]:"fire-fn-compat",[Y0]:"fire-iid",[X0]:"fire-iid-compat",[Z0]:"fire-fcm",[eA]:"fire-fcm-compat",[tA]:"fire-perf",[nA]:"fire-perf-compat",[rA]:"fire-rc",[sA]:"fire-rc-compat",[iA]:"fire-gcs",[aA]:"fire-gcs-compat",[oA]:"fire-fst",[cA]:"fire-fst-compat",[uA]:"fire-vertex","fire-js":"fire-js",[lA]:"fire-js-all"};/**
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
 */var Wu=new Map,fA=new Map,AB=new Map;function RE(r,e){try{r.container.addComponent(e)}catch(t){fn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function ar(r){let e=r.name;if(AB.has(e))return fn.debug(`There were multiple attempts to register component ${e}.`),!1;AB.set(e,r);for(let t of Wu.values())RE(t,r);for(let t of fA.values())RE(t,r);return!0}function ii(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function xE(r,e,t=zu){ii(r,e).clearInstance(t)}function Nt(r){return r==null?!1:r.settings!==void 0}/**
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
 */var dA={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},On=new Nn("app","Firebase",dA);/**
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
 */var bB=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ht("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw On.create("app-deleted",{appName:this._name})}};/**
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
 */var or=hA;function PB(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:zu,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw On.create("bad-app-name",{appName:String(s)});if(t||(t=fB()),!t)throw On.create("no-options");let i=Wu.get(s);if(i)if(tn(t,i.options)){if(tn(n,i.config))return i;throw On.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw On.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new ju(s);for(let c of AB.values())a.addComponent(c);let o=new bB(t,n,a);return Wu.set(s,o),o}function NB(r=zu){let e=Wu.get(r);if(!e&&r===zu&&fB())return PB();if(!e)throw On.create("no-app",{appName:r});return e}function nn(r,e,t){let n=BA[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),fn.warn(a.join(" "));return}ar(new Ht(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var pA="firebase-heartbeat-database",gA=1,Va="firebase-heartbeat-store",DB=null;function kE(){return DB||(DB=vE(pA,gA,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Va)}catch(t){console.warn(t)}}}}).catch(r=>{throw On.create("idb-open",{originalErrorMessage:r.message})})),DB}async function mA(r){try{let t=(await kE()).transaction(Va),n=await t.objectStore(Va).get(FE(r));return await t.done,n}catch(e){if(e instanceof Tt)fn.warn(e.message);else{let t=On.create("idb-get",{originalErrorMessage:e?.message});fn.warn(t.message)}}}async function PE(r,e){try{let n=(await kE()).transaction(Va,"readwrite");await n.objectStore(Va).put(e,FE(r)),await n.done}catch(t){if(t instanceof Tt)fn.warn(t.message);else{let n=On.create("idb-set",{originalErrorMessage:t?.message});fn.warn(n.message)}}}function FE(r){return`${r.name}!${r.options.appId}`}/**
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
 */var CA=1024,EA=30,vB=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new SB(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=NE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>EA){let s=yA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){fn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=NE(),{heartbeatsToSend:t,unsentEntries:n}=_A(this._heartbeatsCache.heartbeats),s=hB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return fn.warn(e),""}}};function NE(){return new Date().toISOString().substring(0,10)}function _A(r,e=CA){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),OE(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),OE(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var SB=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Hu()?mE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await mA(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return PE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return PE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function OE(r){return hB(JSON.stringify({version:2,heartbeats:r})).length}function yA(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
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
 */function wA(r){ar(new Ht("platform-logger",e=>new IB(e),"PRIVATE")),ar(new Ht("heartbeat",e=>new vB(e),"PRIVATE")),nn(TB,SE,r),nn(TB,SE,"esm2020"),nn("fire-js","")}/**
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
 */var RB="firebase-js-sdk-policy",DA=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Ju,LE=!1;function VE(r){if(!DA.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function IA(){if(Ju===void 0){Ju=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Ju=r.createPolicy(RB,{createScriptURL:VE})}catch{LE=!0}}return Ju}function ME(r,e){VE(e);let t=IA();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw LE&&fn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${RB}" Trusted Types policy. To fix this, add "${RB}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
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
 */wA("");var TA="firebase",AA="13.5.1";/**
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
 */nn(TA,AA,"app");/**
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
 */function a_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var o_=a_,u_=new Nn("auth","Firebase",a_());/**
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
 */var tc=new ir("@firebase/auth");function Ua(r,...e){tc.logLevel<=fe.WARN&&tc.warn(`Auth (${or}): ${r}`,...e)}function $u(r,...e){tc.logLevel<=fe.ERROR&&tc.error(`Auth (${or}): ${r}`,...e)}/**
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
 */function rn(r,...e){throw nf(r,...e)}function qt(r,...e){return nf(r,...e)}function za(r,e,t){let n={...o_(),[e]:t};return new Nn("auth","Firebase",n).create(e,{appName:r.name})}function Qr(r){return za(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bA(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&rn(r,"argument-error"),za(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function nf(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return u_.create(r,...e)}function ne(r,e,...t){if(!r)throw nf(e,...t)}function dn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw $u(e),new Error(e)}function $r(r,e){r||dn(e)}/**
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
 */function MB(){return typeof self<"u"&&self.location?.href||""}function vA(){return GE()==="http:"||GE()==="https:"}function GE(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function SA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vA()||dE()||"connection"in navigator)?navigator.onLine:!0}function RA(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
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
 */var Yr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,$r(t>e,"Short delay should be less than long delay!"),this.isMobile=hE()||pE()}get(){return SA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function rf(r,e){$r(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var nc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;dn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;dn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;dn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var PA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var NA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],OA=new Yr(3e4,6e4),c_=new WeakMap;function xA(r){return r instanceof Tt?c_.get(r):void 0}function ze(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function ct(r,e,t,n,s={}){return l_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=ni({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return fE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&zr(r.emulatorConfig.host)&&(l.credentials="include"),nc.fetch()(await h_(r,r.config.apiHost,t,o),l)})}async function l_(r,e,t){r._canInitEmulator=!1;let n={...PA,...e};try{let s=new GB(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Ga(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=Ga(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=Ga(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=Ga(r,"user-disabled",a);else{let f=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?za(r,f,l):qt(r,f)}throw i.ok||c_.set(h,i.status),h}}catch(s){if(s instanceof Tt)throw s;rn(r,"network-request-failed",{message:String(s)})}}async function rs(r,e,t,n,s={}){let i=await ct(r,e,t,n,s);return"mfaPendingCredential"in i&&rn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function h_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?rf(r.config,s):`${r.config.apiScheme}://${s}`;return NA.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function kA(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var GB=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(qt(this.auth,"network-request-failed")),OA.get())})}};function Ga(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=qt(r,e,n);return s.customData._tokenResponse=t,s}/**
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
 */function UE(r){return r!==void 0&&r.enterprise!==void 0}var rc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return kA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function B_(r,e){return ct(r,"GET","/v2/recaptchaConfig",ze(r,e))}/**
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
 */async function FA(r,e){return ct(r,"POST","/v1/accounts:delete",e)}async function sc(r,e){return ct(r,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ha(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function f_(r,e=!1){let t=Pe(r),n=await t.getIdToken(e),s=sf(n);ne(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Ha(OB(s.auth_time)),issuedAtTime:Ha(OB(s.iat)),expirationTime:Ha(OB(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function OB(r){return Number(r)*1e3}function sf(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return $u("JWT malformed, contained fewer than 3 sections"),null;try{let s=Gu(t);return s?JSON.parse(s):($u("Failed to decode base64 JWT payload"),null)}catch(s){return $u("Caught error parsing JWT payload as JSON",s?.toString()),null}}function HE(r){let e=sf(r);return ne(e,"internal-error"),ne(typeof e.exp<"u","internal-error"),ne(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Wa(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw af(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function af(r){return r instanceof Tt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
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
 */var UB=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(af(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=xA(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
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
 */var Qa=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ha(this.lastLoginAt),this.creationTime=Ha(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function ic(r){let e=r.auth,t=await r.getIdToken(),n=await Wa(r,sc(e,{idToken:t}));ne(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?p_(s.providerUserInfo):[],a=LA(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Qa(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function d_(r){let e=Pe(r);await ic(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function LA(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function p_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function VA(r,e){let t=await l_(r,{},async()=>{let n=ni({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await h_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&zr(r.emulatorConfig.host)&&(c.credentials="include"),nc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function MA(r,e){return ct(r,"POST","/v2/accounts:revokeToken",ze(r,e))}/**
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
 */var qa=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ne(e.idToken,"internal-error"),ne(typeof e.idToken<"u","internal-error"),ne(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):HE(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ne(e.length!==0,"internal-error");let t=HE(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ne(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await VA(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(ne(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(ne(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(ne(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return dn("not implemented")}};/**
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
 */function ur(r,e){ne(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var xn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new UB(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Qa(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Wa(this,this.stsTokenManager.getToken(this.auth,e));if(ne(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){Ua(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return f_(this,e)}reload(){return d_(this)}_assign(e){this!==e&&(ne(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ne(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await ic(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Nt(this.auth.app))return Promise.reject(Qr(this.auth));let e=await this.getIdToken();return await Wa(this,FA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:f,emailVerified:p,isAnonymous:C,providerData:g,stsTokenManager:S}=t;ne(f&&S,e,"internal-error");let O=qa.fromJSON(this.name,S);ne(typeof f=="string",e,"internal-error"),ur(n,e.name),ur(s,e.name),ne(typeof p=="boolean",e,"internal-error"),ne(typeof C=="boolean",e,"internal-error"),ur(i,e.name),ur(a,e.name),ur(o,e.name),ur(c,e.name),ur(l,e.name),ur(h,e.name);let U=new r({uid:f,auth:e,email:s,emailVerified:p,displayName:n,isAnonymous:C,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:O,createdAt:l,lastLoginAt:h});return g&&Array.isArray(g)&&(U.providerData=g.map(z=>({...z}))),c&&(U._redirectEventId=c),U}static async _fromIdTokenResponse(e,t,n=!1){let s=new qa;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await ic(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];ne(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?p_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new qa;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Qa(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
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
 */var qE=new Map;function kn(r){$r(r instanceof Function,"Expected a class definition");let e=qE.get(r);return e?($r(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,qE.set(r,e),e)}/**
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
 */var ac=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ac.type="NONE";var HB=ac;/**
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
 */function Yu(r,e,t){return`firebase:${r}:${e}:${t}`}var ja=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Yu(this.userKey,i.apiKey,a),this.fullPersistenceKey=Yu("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:xn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await sc(this.auth,{idToken:e}).catch(()=>{});return t?xn._fromGetAccountInfoResponse(this.auth,t,e):null}return xn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(kn(HB),e,n);let s=Yu(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let g of t){let S=null;try{S=await g._get(s)}catch{o.add(g);continue}if(S)try{let O;if(typeof S=="string"){let U=await sc(e,{idToken:S}).catch(()=>{});if(!U)break;O=await xn._fromGetAccountInfoResponse(e,U,S)}else O=xn._fromJSON(e,S);i=O,a=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:S,timedOut:O}=await g._probeAvailability();if(S)return g;O&&(o.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),h=l[0]||kn(HB),f=null;a&&i&&(a!==h&&(f=i),h=a);let p=c.has(h)?i:null,C=l.filter(g=>g._shouldAllowMigration);return!h._shouldAllowMigration||!C.length&&!c.has(h)?new r(h,e,n,p):(c.has(h)||(h=C[0],f&&await h._set(s,f.toJSON())),await Promise.all(t.map(async g=>{if(g!==h&&!o.has(g))try{await g._remove(s)}catch{}})),new r(h,e,n,p))}};/**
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
 */function jE(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(E_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(g_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(y_(e))return"Blackberry";if(w_(e))return"Webos";if(m_(e))return"Safari";if((e.includes("chrome/")||C_(e))&&!e.includes("edge/"))return"Chrome";if(__(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function g_(r=xe()){return/firefox\//i.test(r)}function m_(r=xe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function C_(r=xe()){return/crios\//i.test(r)}function E_(r=xe()){return/iemobile/i.test(r)}function __(r=xe()){return/android/i.test(r)}function y_(r=xe()){return/blackberry/i.test(r)}function w_(r=xe()){return/webos/i.test(r)}function of(r=xe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function GA(r=xe()){return of(r)&&!!window.navigator?.standalone}function UA(){return gE()&&document.documentMode===10}function D_(r=xe()){return of(r)||__(r)||w_(r)||y_(r)||/windows phone/i.test(r)||E_(r)}/**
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
 */function I_(r,e=[]){let t;switch(r){case"Browser":t=jE(xe());break;case"Worker":t=`${jE(xe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${or}/${n}`}/**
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
 */var qB=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function HA(r,e={}){return ct(r,"GET","/v2/passwordPolicy",ze(r,e))}/**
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
 */var qA=6,jB=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??qA,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var KB=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oc(this),this.idTokenSubscription=new oc(this),this.beforeStateQueue=new qB(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=u_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=kn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await ja.create(this,e)}catch(n){Ua(`Failed to initialize persistence: ${n}`),this.persistenceManager=await ja.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){Ua(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ne(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await sc(this,{idToken:e}),n=await xn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Nt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return ne(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await ic(e)}catch(i){if(af(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=RA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Nt(this.app))return Promise.reject(Qr(this));let t=e?Pe(e):null;return t&&ne(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ne(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Nt(this.app)?Promise.reject(Qr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Nt(this.app)?Promise.reject(Qr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await HA(this),t=new jB(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Nn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await MA(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&kn(e)||this._popupRedirectResolver;ne(t,this,"argument-error"),this.redirectPersistenceManager=await ja.create(this,[kn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=za(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&ne(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(ne(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=za(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ne(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=I_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Nt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Ua(`Error while retrieving App Check token: ${e.error}`),e?.token}};function ss(r){return Pe(r)}var oc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=EE(t=>this.observer=t)}get next(){return ne(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var Ic={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jA(r){Ic=r}function T_(r){return Ic.loadJS(r)}function KA(){return Ic.recaptchaEnterpriseScript}function JA(){return Ic.gapiScript}function A_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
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
 */var JB=class{constructor(){this.enterprise=new zB}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},zB=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var zA="recaptcha-enterprise",Ka="NO_RECAPTCHA",KE="onFirebaseAuthREInstanceReady",$a=class r{constructor(e){this.type=zA,this.auth=ss(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{B_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new rc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;UE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Ka)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new JB().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&UE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=KA();c.length!==0&&(c+=o+`&onload=${KE}`),r.scriptInjectionDeferred=new ti,window[KE]=()=>{r.scriptInjectionDeferred?.resolve()},T_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};$a.scriptInjectionDeferred=null;async function Ma(r,e,t,n=!1,s=!1){let i=new $a(r),a;if(s)a=Ka;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Ja(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Ma(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Ma(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Ma(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Ma(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Ma(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function WA(r){let e=ss(r),t=await B_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new rc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new $a(e).verify().catch(()=>{})}/**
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
 */function b_(r,e){let t=ii(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(tn(i,e??{}))return s;rn(s,"already-initialized")}return t.initialize({options:e})}function QA(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(kn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function v_(r,e,t){let n=ss(r);ne(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=S_(e),{host:a,port:o}=$A(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){ne(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),ne(tn(l,n.config.emulator)&&tn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,zr(a)?qu(`${i}//${a}${c}`):s||YA()}function S_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function $A(r){let e=S_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:JE(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:JE(a)}}}function JE(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function YA(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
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
 */var Xr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return dn("not implemented")}_getIdTokenResponse(e){return dn("not implemented")}_linkToIdToken(e,t){return dn("not implemented")}_getReauthenticationResolver(e){return dn("not implemented")}};/**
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
 */async function XA(r,e){return ct(r,"POST","/v1/accounts:signUp",e)}/**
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
 */async function ZA(r,e){return rs(r,"POST","/v1/accounts:signInWithPassword",ze(r,e))}/**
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
 */async function eb(r,e){return rs(r,"POST","/v1/accounts:signInWithEmailLink",ze(r,e))}async function tb(r,e){return rs(r,"POST","/v1/accounts:signInWithEmailLink",ze(r,e))}/**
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
 */var Ya=class r extends Xr{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ja(e,t,"signInWithPassword",ZA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return eb(e,{email:this._email,oobCode:this._password});default:rn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ja(e,n,"signUpPassword",XA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return tb(e,{idToken:t,email:this._email,oobCode:this._password});default:rn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function ai(r,e){return rs(r,"POST","/v1/accounts:signInWithIdp",ze(r,e))}/**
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
 */var nb="http://localhost",Zr=class r extends Xr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):rn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return ai(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,ai(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ai(e,t)}buildRequest(){let e={requestUri:nb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ni(t)}return e}};/**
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
 */async function zE(r,e){return ct(r,"POST","/v1/accounts:sendVerificationCode",ze(r,e))}async function rb(r,e){return rs(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,e))}async function sb(r,e){let t=await rs(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,e));if(t.temporaryProof)throw Ga(r,"account-exists-with-different-credential",t);return t}var ib={USER_NOT_FOUND:"user-not-found"};async function ab(r,e){let t={...e,operation:"REAUTH"};return rs(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,t),ib)}/**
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
 */var Xa=class r extends Xr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return rb(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return sb(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return ab(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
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
 */function ob(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ub(r){let e=ri(si(r)).link,t=e?ri(si(e)).deep_link_id:null,n=ri(si(r)).deep_link_id;return(n?ri(si(n)).link:null)||n||t||e||r}var uc=class r{constructor(e){let t=ri(si(e)),n=t.apiKey??null,s=t.oobCode??null,i=ob(t.mode??null);ne(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=ub(e);try{return new r(t)}catch{return null}}};/**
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
 */var ui=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Ya._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=uc.parseLink(t);return ne(n,"argument-error"),Ya._fromEmailAndCode(e,n.code,n.tenantId)}};ui.PROVIDER_ID="password";ui.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ui.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var Za=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var es=class extends Za{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var eo=class r extends es{constructor(){super("facebook.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};eo.FACEBOOK_SIGN_IN_METHOD="facebook.com";eo.PROVIDER_ID="facebook.com";/**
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
 */var ts=class r extends es{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};ts.GOOGLE_SIGN_IN_METHOD="google.com";ts.PROVIDER_ID="google.com";/**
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
 */var to=class r extends es{constructor(){super("github.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};to.GITHUB_SIGN_IN_METHOD="github.com";to.PROVIDER_ID="github.com";/**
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
 */var no=class r extends es{constructor(){super("twitter.com")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};no.TWITTER_SIGN_IN_METHOD="twitter.com";no.PROVIDER_ID="twitter.com";/**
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
 */var ro=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await xn._fromIdTokenResponse(e,n,s),a=WE(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=WE(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function WE(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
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
 */var WB=class r extends Tt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function R_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?WB._fromErrorAndOperation(r,i,e,n):i})}/**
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
 */async function cb(r,e,t=!1){let n=await Wa(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return ro._forOperation(r,"link",n)}/**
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
 */async function lb(r,e,t=!1){let{auth:n}=r;if(Nt(n.app))return Promise.reject(Qr(n));let s="reauthenticate";try{let i=await Wa(r,R_(n,s,e,r),t);ne(i.idToken,n,"internal-error");let a=sf(i.idToken);ne(a,n,"internal-error");let{sub:o}=a;return ne(r.uid===o,n,"user-mismatch"),ro._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&rn(n,"user-mismatch"),i}}/**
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
 */async function hb(r,e,t=!1){if(Nt(r.app))return Promise.reject(Qr(r));let n="signIn",s=await R_(r,n,e),i=await ro._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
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
 */function P_(r,e,t,n){return Pe(r).onIdTokenChanged(e,t,n)}function N_(r,e,t){return Pe(r).beforeAuthStateChanged(e,t)}function uf(r,e,t,n){return Pe(r).onAuthStateChanged(e,t,n)}function cf(r){return Pe(r).signOut()}/**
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
 */function QE(r,e){return ct(r,"POST","/v2/accounts/mfaEnrollment:start",ze(r,e))}function Bb(r,e){return ct(r,"POST","/v2/accounts/mfaEnrollment:finalize",ze(r,e))}function fb(r,e){return ct(r,"POST","/v2/accounts/mfaEnrollment:start",ze(r,e))}function db(r,e){return ct(r,"POST","/v2/accounts/mfaEnrollment:finalize",ze(r,e))}var cc="__sak";/**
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
 */var lc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(cc,"1"),this.storage.removeItem(cc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var pb=1e3,gb=10,hc=class extends lc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=D_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);UA()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,gb):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},pb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};hc.type="LOCAL";var O_=hc;/**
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
 */var mb=1e3;function xB(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function kB(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var QB=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=kB(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:xB(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=kB(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=kB(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(p=>p.name===n);h&&t(h.value),l.deleted.find(p=>p.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=xB(n),i=setInterval(()=>{let o=xB(n);o!==s&&(t(o),s=o)},mb),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};QB.type="COOKIE";/**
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
 */var Bc=class extends lc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Bc.type="SESSION";var lf=Bc;/**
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
 */function Cb(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var fc=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await Cb(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};fc.receivers=[];/**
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
 */function hf(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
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
 */var $B=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=hf("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(f){let p=f;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(p.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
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
 */function pn(){return window}function Eb(r){pn().location.href=r}/**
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
 */function x_(){return typeof pn().WorkerGlobalScope<"u"&&typeof pn().importScripts=="function"}async function _b(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function yb(){return navigator?.serviceWorker?.controller||null}function wb(){return x_()?self:null}/**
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
 */var k_="firebaseLocalStorageDb",Db=1,ci="firebaseLocalStorage",dc="fbase_key",$E="firebase:auth:idb",Ib=800,Tb=3,YE=800,ao=2500,oi="DB_TIMEOUT",ns=class{constructor(e){this.request=e}toPromise(e=ao){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(oi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function Tc(r,e){return r.transaction([ci],e?"readwrite":"readonly").objectStore(ci)}function Ab(){let r=indexedDB.deleteDatabase(k_);return new ns(r).toPromise()}function F_(){let r=indexedDB.open(k_,Db);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(oi)))},ao);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(ci,{keyPath:dc})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(ci))n=!0,e(i);else{i.close();try{await Ab();let a=await F_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function bb(r,e,t,n=ao){let s=Tc(r,!0).put({[dc]:e,value:t});return new ns(s).toPromise(n)}async function vb(r,e){let t=Tc(r,!1).get(e),n=await new ns(t).toPromise();return n===void 0?null:n.value}function Sb(r,e,t=ao){let n=Tc(r,!0).delete(e);return new ns(n).toPromise(t)}function Rb(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function XE(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function FB(r,e,t,n=ao){let s=r.transaction([ci],"readwrite"),i=s.objectStore(ci);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},f=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(oi))}},n),p=g=>{c||(c=!0,clearTimeout(f),a(g))},C=g=>{c||(c=!0,clearTimeout(f),o(g))};try{s.addEventListener("complete",()=>{l&&p(h)}),s.addEventListener("error",()=>C(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>C(Rb(s)));let g=i.get(e);g.addEventListener("error",()=>C(g.error)),g.addEventListener("success",()=>{if(!c)try{let S=g.result,O=S?.value??null,{request:U,changed:z}=t(i,S);if(!U){h={changed:!1,skipped:!0,existingValue:O},l=!0;return}h={changed:z,skipped:!1,existingValue:O},U.addEventListener("error",()=>C(U.error)),U.addEventListener("success",()=>{l=!0})}catch(S){try{s.abort()}catch{}C(S)}})}catch(g){C(g)}})}var pc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=F_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===oi||!t()||n++>Tb)throw a}}}async initializeServiceWorkerMessaging(){return x_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=fc._getInstance(wb()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await _b(),!this.activeServiceWorker)return;this.sender=new $B(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||yb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await bb(e,cc,"1",YE),await Sb(e,cc,YE)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===oi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>FB(i,e,(a,o)=>({changed:XE(o,t),request:a.put({[dc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>FB(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:XE(c,t),request:o.put({[dc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>vb(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===oi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>FB(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=Tc(i,!1).getAll();return new ns(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&Ua(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel($E);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel($E);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Ib)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};pc.type="LOCAL";var L_=pc;/**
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
 */function ZE(r,e){return ct(r,"POST","/v2/accounts/mfaSignIn:start",ze(r,e))}function Pb(r,e){return ct(r,"POST","/v2/accounts/mfaSignIn:finalize",ze(r,e))}function Nb(r,e){return ct(r,"POST","/v2/accounts/mfaSignIn:finalize",ze(r,e))}/**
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
 */var oN=A_("rcb"),uN=new Yr(3e4,6e4);/**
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
 */var Xu="recaptcha";/**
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
 */async function Ob(r,e,t){if(!r._getRecaptchaConfig())try{await WA(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){ne(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ja(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Ka){ne(t?.type===Xu,l,"argument-error");let f=await LB(l,h,t);return QE(l,f)}return QE(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ne(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;ne(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ja(r,a,"mfaSmsSignIn",async(h,f)=>{if(f.phoneSignInInfo.captchaResponse===Ka){ne(t?.type===Xu,h,"argument-error");let p=await LB(h,f,t);return ZE(h,p)}return ZE(h,f)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ja(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Ka){ne(t?.type===Xu,c,"argument-error");let h=await LB(c,l,t);return zE(c,h)}return zE(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function LB(r,e,t){ne(t.type===Xu,r,"argument-error");let n=await t.verify();ne(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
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
 */var so=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=ss(e)}verifyPhoneNumber(e,t){return Ob(this.auth,e,Pe(t))}static credential(e,t){return Xa._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Xa._fromTokenResponse(t,n):null}};so.PROVIDER_ID="phone";so.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function V_(r,e){return e?kn(e):(ne(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */var io=class extends Xr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ai(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ai(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ai(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function xb(r){return hb(r.auth,new io(r),r.bypassAuthState)}function kb(r){let{auth:e,user:t}=r;return ne(t,e,"internal-error"),lb(t,new io(r),r.bypassAuthState)}async function Fb(r){let{auth:e,user:t}=r;return ne(t,e,"internal-error"),cb(t,new io(r),r.bypassAuthState)}/**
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
 */var gc=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return xb;case"linkViaPopup":case"linkViaRedirect":return Fb;case"reauthViaPopup":case"reauthViaRedirect":return kb;default:rn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var Lb=new Yr(2e3,1e4);async function Bf(r,e,t){if(Nt(r.app))return Promise.reject(qt(r,"operation-not-supported-in-this-environment"));let n=ss(r);bA(r,e,Za);let s=V_(n,t);return new mc(n,"signInViaPopup",e,s).executeNotNull()}var mc=class r extends gc{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ne(e,this.auth,"internal-error"),e}async onExecution(){$r(this.filter.length===1,"Popup operations only handle one event");let e=hf();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(qt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(qt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Lb.get())}};e()}};mc.currentPopupAction=null;/**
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
 */var Vb="pendingRedirect",Zu=new Map,YB=class extends gc{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Zu.get(this.auth._key());if(!e){try{let n=await Mb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}Zu.set(this.auth._key(),e)}return this.bypassAuthState||Zu.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Mb(r,e){let t=Hb(e),n=Ub(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function Gb(r,e){Zu.set(r._key(),e)}function Ub(r){return kn(r._redirectPersistence)}function Hb(r){return Yu(Vb,r.config.apiKey,r.name)}/**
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
 */async function qb(r,e,t=!1){if(Nt(r.app))return Promise.reject(Qr(r));let n=ss(r),s=V_(n,e),a=await new YB(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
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
 */var jb=600*1e3,XB=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Kb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!M_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(qt(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=jb&&this.cachedEventUids.clear(),this.cachedEventUids.has(e_(e))}saveEventToCache(e){this.cachedEventUids.add(e_(e)),this.lastProcessedEventTime=Date.now()}};function e_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function M_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function Kb(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return M_(r);default:return!1}}/**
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
 */async function Jb(r,e={}){return ct(r,"GET","/v1/projects",e)}/**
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
 */var zb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Wb=/^https?/;async function Qb(r){if(r.config.emulator)return;let{authorizedDomains:e}=await Jb(r);for(let t of e)try{if($b(t))return}catch{}rn(r,"unauthorized-domain")}function $b(r){let e=MB(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!Wb.test(t))return!1;if(zb.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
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
 */var Yb=new Yr(3e4,6e4);function t_(){let r=pn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function Xb(r){return new Promise((e,t)=>{function n(){t_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{t_(),t(qt(r,"network-request-failed"))},timeout:Yb.get()})}if(pn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(pn().gapi?.load)n();else{let s=A_("iframefcb");return pn()[s]=()=>{gapi.load?n():t(qt(r,"network-request-failed"))},T_(`${JA()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw ec=null,e})}var ec=null;function Zb(r){return ec=ec||Xb(r),ec}/**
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
 */var ev=new Yr(5e3,15e3),tv="__/auth/iframe",nv="emulator/auth/iframe",rv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},sv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function iv(r){let e=r.config;ne(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?rf(e,nv):`https://${r.config.authDomain}/${tv}`,n={apiKey:e.apiKey,appName:r.name,v:or},s=sv.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${ni(n).slice(1)}`}async function av(r){let e=await Zb(r),t=pn().gapi;return ne(t,r,"internal-error"),e.open({where:document.body,url:iv(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:rv,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=qt(r,"network-request-failed"),o=pn().setTimeout(()=>{i(a)},ev.get());function c(){pn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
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
 */var ov={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},uv=500,cv=600,lv="_blank",hv="http://localhost",Cc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Bv(r,e,t,n=uv,s=cv){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...ov,width:n.toString(),height:s.toString(),top:i,left:a},l=xe().toLowerCase();t&&(o=C_(l)?lv:t),g_(l)&&(e=e||hv,c.scrollbars="yes");let h=Object.entries(c).reduce((p,[C,g])=>`${p}${C}=${g},`,"");if(GA(l)&&o!=="_self")return fv(e||"",o),new Cc(null);let f=window.open(e||"",o,h);ne(f,r,"popup-blocked");try{f.focus()}catch{}return new Cc(f)}function fv(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */var dv="__/auth/handler",pv="emulator/auth/handler",gv=encodeURIComponent("fac");async function n_(r,e,t,n,s,i){ne(r.config.authDomain,r,"auth-domain-config-required"),ne(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:or,eventId:s};if(e instanceof Za){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",CE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,f]of Object.entries(i||{}))a[h]=f}if(e instanceof es){let h=e.getScopes().filter(f=>f!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${gv}=${encodeURIComponent(c)}`:"";return`${mv(r)}?${ni(o).slice(1)}${l}`}function mv({config:r}){return r.emulator?rf(r,pv):`https://${r.authDomain}/${dv}`}/**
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
 */var VB="webStorageSupport",ZB=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=lf,this._completeRedirectFn=qb,this._overrideRedirectResult=Gb}async _openPopup(e,t,n,s){$r(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await n_(e,t,n,MB(),s);return Bv(e,i,hf())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await n_(e,t,n,MB(),s);return Eb(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):($r(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await av(e),n=new XB(e);return t.register("authEvent",s=>(ne(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(VB,{type:VB},s=>{let i=s?.[0]?.[VB];i!==void 0&&t(!!i),rn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Qb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return D_()||m_()||of()}},G_=ZB,Ec=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return dn("unexpected MultiFactorSessionType")}}},ef=class r extends Ec{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return Bb(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Pb(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},_c=class{constructor(){}static assertion(e){return ef._fromCredential(e)}};_c.FACTOR_ID="phone";var yc=class{static assertionForEnrollment(e,t){return wc._fromSecret(e,t)}static assertionForSignIn(e,t){return wc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ne(typeof t.user?.auth<"u","internal-error");let n=await fb(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Dc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};yc.FACTOR_ID="totp";var wc=class r extends Ec{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return ne(typeof this.secret<"u",e,"argument-error"),db(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ne(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return Nb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Dc=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Qu(e)||Qu(t))&&(n=!0),n&&(Qu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Qu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Qu(r){return typeof r>"u"||r?.length===0}var r_="@firebase/auth",s_="1.13.13";/**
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
 */var tf=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ne(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function Cv(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Ev(r){ar(new Ht("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;ne(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:I_(r)},l=new KB(n,s,i,c);return QA(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),ar(new Ht("auth-internal",e=>{let t=ss(e.getProvider("auth").getImmediate());return(n=>new tf(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),nn(r_,s_,Cv(r)),nn(r_,s_,"esm2020")}/**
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
 */function _v(){return document.getElementsByTagName("head")?.[0]??document}function yv(r){return new Promise((e,t)=>{let n=document.createElement("script");try{ME(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=qt("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",_v().appendChild(n)})}/**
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
 */var wv=300,Dv=dB("authIdTokenMaxAge")||wv,i_=null,Iv=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>Dv)return;let s=t?.token;i_!==s&&(i_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function ff(r=NB()){let e=ii(r,"auth");if(e.isInitialized())return e.getImmediate();let t=b_(r,{popupRedirectResolver:G_,persistence:[L_,O_,lf]}),n=dB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=Iv(i.toString());N_(t,a,()=>a(t.currentUser)),P_(t,o=>a(o))}}let s=lE("auth");return s&&v_(t,`http://${s}`),t}jA({loadJS:yv,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Ev("Browser");var U_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},H_={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Fn,df;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,y){function D(){}D.prototype=y.prototype,T.F=y.prototype,T.prototype=new D,T.prototype.constructor=T,T.D=function(v,A,N){for(var w=Array(arguments.length-2),It=2;It<arguments.length;It++)w[It-2]=arguments[It];return y.prototype[A].apply(v,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,y,D){D||(D=0);let v=Array(16);if(typeof y=="string")for(var A=0;A<16;++A)v[A]=y.charCodeAt(D++)|y.charCodeAt(D++)<<8|y.charCodeAt(D++)<<16|y.charCodeAt(D++)<<24;else for(A=0;A<16;++A)v[A]=y[D++]|y[D++]<<8|y[D++]<<16|y[D++]<<24;y=T.g[0],D=T.g[1],A=T.g[2];let N=T.g[3],w;w=y+(N^D&(A^N))+v[0]+3614090360&4294967295,y=D+(w<<7&4294967295|w>>>25),w=N+(A^y&(D^A))+v[1]+3905402710&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(D^N&(y^D))+v[2]+606105819&4294967295,A=N+(w<<17&4294967295|w>>>15),w=D+(y^A&(N^y))+v[3]+3250441966&4294967295,D=A+(w<<22&4294967295|w>>>10),w=y+(N^D&(A^N))+v[4]+4118548399&4294967295,y=D+(w<<7&4294967295|w>>>25),w=N+(A^y&(D^A))+v[5]+1200080426&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(D^N&(y^D))+v[6]+2821735955&4294967295,A=N+(w<<17&4294967295|w>>>15),w=D+(y^A&(N^y))+v[7]+4249261313&4294967295,D=A+(w<<22&4294967295|w>>>10),w=y+(N^D&(A^N))+v[8]+1770035416&4294967295,y=D+(w<<7&4294967295|w>>>25),w=N+(A^y&(D^A))+v[9]+2336552879&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(D^N&(y^D))+v[10]+4294925233&4294967295,A=N+(w<<17&4294967295|w>>>15),w=D+(y^A&(N^y))+v[11]+2304563134&4294967295,D=A+(w<<22&4294967295|w>>>10),w=y+(N^D&(A^N))+v[12]+1804603682&4294967295,y=D+(w<<7&4294967295|w>>>25),w=N+(A^y&(D^A))+v[13]+4254626195&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(D^N&(y^D))+v[14]+2792965006&4294967295,A=N+(w<<17&4294967295|w>>>15),w=D+(y^A&(N^y))+v[15]+1236535329&4294967295,D=A+(w<<22&4294967295|w>>>10),w=y+(A^N&(D^A))+v[1]+4129170786&4294967295,y=D+(w<<5&4294967295|w>>>27),w=N+(D^A&(y^D))+v[6]+3225465664&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^D&(N^y))+v[11]+643717713&4294967295,A=N+(w<<14&4294967295|w>>>18),w=D+(N^y&(A^N))+v[0]+3921069994&4294967295,D=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(D^A))+v[5]+3593408605&4294967295,y=D+(w<<5&4294967295|w>>>27),w=N+(D^A&(y^D))+v[10]+38016083&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^D&(N^y))+v[15]+3634488961&4294967295,A=N+(w<<14&4294967295|w>>>18),w=D+(N^y&(A^N))+v[4]+3889429448&4294967295,D=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(D^A))+v[9]+568446438&4294967295,y=D+(w<<5&4294967295|w>>>27),w=N+(D^A&(y^D))+v[14]+3275163606&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^D&(N^y))+v[3]+4107603335&4294967295,A=N+(w<<14&4294967295|w>>>18),w=D+(N^y&(A^N))+v[8]+1163531501&4294967295,D=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(D^A))+v[13]+2850285829&4294967295,y=D+(w<<5&4294967295|w>>>27),w=N+(D^A&(y^D))+v[2]+4243563512&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^D&(N^y))+v[7]+1735328473&4294967295,A=N+(w<<14&4294967295|w>>>18),w=D+(N^y&(A^N))+v[12]+2368359562&4294967295,D=A+(w<<20&4294967295|w>>>12),w=y+(D^A^N)+v[5]+4294588738&4294967295,y=D+(w<<4&4294967295|w>>>28),w=N+(y^D^A)+v[8]+2272392833&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^D)+v[11]+1839030562&4294967295,A=N+(w<<16&4294967295|w>>>16),w=D+(A^N^y)+v[14]+4259657740&4294967295,D=A+(w<<23&4294967295|w>>>9),w=y+(D^A^N)+v[1]+2763975236&4294967295,y=D+(w<<4&4294967295|w>>>28),w=N+(y^D^A)+v[4]+1272893353&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^D)+v[7]+4139469664&4294967295,A=N+(w<<16&4294967295|w>>>16),w=D+(A^N^y)+v[10]+3200236656&4294967295,D=A+(w<<23&4294967295|w>>>9),w=y+(D^A^N)+v[13]+681279174&4294967295,y=D+(w<<4&4294967295|w>>>28),w=N+(y^D^A)+v[0]+3936430074&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^D)+v[3]+3572445317&4294967295,A=N+(w<<16&4294967295|w>>>16),w=D+(A^N^y)+v[6]+76029189&4294967295,D=A+(w<<23&4294967295|w>>>9),w=y+(D^A^N)+v[9]+3654602809&4294967295,y=D+(w<<4&4294967295|w>>>28),w=N+(y^D^A)+v[12]+3873151461&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^D)+v[15]+530742520&4294967295,A=N+(w<<16&4294967295|w>>>16),w=D+(A^N^y)+v[2]+3299628645&4294967295,D=A+(w<<23&4294967295|w>>>9),w=y+(A^(D|~N))+v[0]+4096336452&4294967295,y=D+(w<<6&4294967295|w>>>26),w=N+(D^(y|~A))+v[7]+1126891415&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~D))+v[14]+2878612391&4294967295,A=N+(w<<15&4294967295|w>>>17),w=D+(N^(A|~y))+v[5]+4237533241&4294967295,D=A+(w<<21&4294967295|w>>>11),w=y+(A^(D|~N))+v[12]+1700485571&4294967295,y=D+(w<<6&4294967295|w>>>26),w=N+(D^(y|~A))+v[3]+2399980690&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~D))+v[10]+4293915773&4294967295,A=N+(w<<15&4294967295|w>>>17),w=D+(N^(A|~y))+v[1]+2240044497&4294967295,D=A+(w<<21&4294967295|w>>>11),w=y+(A^(D|~N))+v[8]+1873313359&4294967295,y=D+(w<<6&4294967295|w>>>26),w=N+(D^(y|~A))+v[15]+4264355552&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~D))+v[6]+2734768916&4294967295,A=N+(w<<15&4294967295|w>>>17),w=D+(N^(A|~y))+v[13]+1309151649&4294967295,D=A+(w<<21&4294967295|w>>>11),w=y+(A^(D|~N))+v[4]+4149444226&4294967295,y=D+(w<<6&4294967295|w>>>26),w=N+(D^(y|~A))+v[11]+3174756917&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~D))+v[2]+718787259&4294967295,A=N+(w<<15&4294967295|w>>>17),w=D+(N^(A|~y))+v[9]+3951481745&4294967295,T.g[0]=T.g[0]+y&4294967295,T.g[1]=T.g[1]+(A+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+A&4294967295,T.g[3]=T.g[3]+N&4294967295}n.prototype.v=function(T,y){y===void 0&&(y=T.length);let D=y-this.blockSize,v=this.C,A=this.h,N=0;for(;N<y;){if(A==0)for(;N<=D;)s(this,T,N),N+=this.blockSize;if(typeof T=="string"){for(;N<y;)if(v[A++]=T.charCodeAt(N++),A==this.blockSize){s(this,v),A=0;break}}else for(;N<y;)if(v[A++]=T[N++],A==this.blockSize){s(this,v),A=0;break}}this.h=A,this.o+=y},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var y=1;y<T.length-8;++y)T[y]=0;y=this.o*8;for(var D=T.length-8;D<T.length;++D)T[D]=y&255,y/=256;for(this.v(T),T=Array(16),y=0,D=0;D<4;++D)for(let v=0;v<32;v+=8)T[y++]=this.g[D]>>>v&255;return T};function i(T,y){var D=o;return Object.prototype.hasOwnProperty.call(D,T)?D[T]:D[T]=y(T)}function a(T,y){this.h=y;let D=[],v=!0;for(let A=T.length-1;A>=0;A--){let N=T[A]|0;v&&N==y||(D[A]=N,v=!1)}this.g=D}var o={};function c(T){return-128<=T&&T<128?i(T,function(y){return new a([y|0],y<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return f;if(T<0)return O(l(-T));let y=[],D=1;for(let v=0;T>=D;v++)y[v]=T/D|0,D*=4294967296;return new a(y,0)}function h(T,y){if(T.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(T.charAt(0)=="-")return O(h(T.substring(1),y));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(y,8)),v=f;for(let N=0;N<T.length;N+=8){var A=Math.min(8,T.length-N);let w=parseInt(T.substring(N,N+A),y);A<8?(A=l(Math.pow(y,A)),v=v.j(A).add(l(w))):(v=v.j(D),v=v.add(l(w)))}return v}var f=c(0),p=c(1),C=c(16777216);r=a.prototype,r.m=function(){if(S(this))return-O(this).m();let T=0,y=1;for(let D=0;D<this.g.length;D++){let v=this.i(D);T+=(v>=0?v:4294967296+v)*y,y*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(g(this))return"0";if(S(this))return"-"+O(this).toString(T);let y=l(Math.pow(T,6));var D=this;let v="";for(;;){let A=J(D,y).g;D=U(D,A.j(y));let N=((D.g.length>0?D.g[0]:D.h)>>>0).toString(T);if(D=A,g(D))return N+v;for(;N.length<6;)N="0"+N;v=N+v}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function g(T){if(T.h!=0)return!1;for(let y=0;y<T.g.length;y++)if(T.g[y]!=0)return!1;return!0}function S(T){return T.h==-1}r.l=function(T){return T=U(this,T),S(T)?-1:g(T)?0:1};function O(T){let y=T.g.length,D=[];for(let v=0;v<y;v++)D[v]=~T.g[v];return new a(D,~T.h).add(p)}r.abs=function(){return S(this)?O(this):this},r.add=function(T){let y=Math.max(this.g.length,T.g.length),D=[],v=0;for(let A=0;A<=y;A++){let N=v+(this.i(A)&65535)+(T.i(A)&65535),w=(N>>>16)+(this.i(A)>>>16)+(T.i(A)>>>16);v=w>>>16,N&=65535,w&=65535,D[A]=w<<16|N}return new a(D,D[D.length-1]&-2147483648?-1:0)};function U(T,y){return T.add(O(y))}r.j=function(T){if(g(this)||g(T))return f;if(S(this))return S(T)?O(this).j(O(T)):O(O(this).j(T));if(S(T))return O(this.j(O(T)));if(this.l(C)<0&&T.l(C)<0)return l(this.m()*T.m());let y=this.g.length+T.g.length,D=[];for(var v=0;v<2*y;v++)D[v]=0;for(v=0;v<this.g.length;v++)for(let A=0;A<T.g.length;A++){let N=this.i(v)>>>16,w=this.i(v)&65535,It=T.i(A)>>>16,Ur=T.i(A)&65535;D[2*v+2*A]+=w*Ur,z(D,2*v+2*A),D[2*v+2*A+1]+=N*Ur,z(D,2*v+2*A+1),D[2*v+2*A+1]+=w*It,z(D,2*v+2*A+1),D[2*v+2*A+2]+=N*It,z(D,2*v+2*A+2)}for(T=0;T<y;T++)D[T]=D[2*T+1]<<16|D[2*T];for(T=y;T<2*y;T++)D[T]=0;return new a(D,0)};function z(T,y){for(;(T[y]&65535)!=T[y];)T[y+1]+=T[y]>>>16,T[y]&=65535,y++}function H(T,y){this.g=T,this.h=y}function J(T,y){if(g(y))throw Error("division by zero");if(g(T))return new H(f,f);if(S(T))return y=J(O(T),y),new H(O(y.g),O(y.h));if(S(y))return y=J(T,O(y)),new H(O(y.g),y.h);if(T.g.length>30){if(S(T)||S(y))throw Error("slowDivide_ only works with positive integers.");for(var D=p,v=y;v.l(T)<=0;)D=ce(D),v=ce(v);var A=oe(D,1),N=oe(v,1);for(v=oe(v,2),D=oe(D,2);!g(v);){var w=N.add(v);w.l(T)<=0&&(A=A.add(D),N=w),v=oe(v,1),D=oe(D,1)}return y=U(T,A.j(y)),new H(A,y)}for(A=f;T.l(y)>=0;){for(D=Math.max(1,Math.floor(T.m()/y.m())),v=Math.ceil(Math.log(D)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),N=l(D),w=N.j(y);S(w)||w.l(T)>0;)D-=v,N=l(D),w=N.j(y);g(N)&&(N=p),A=A.add(N),T=U(T,w)}return new H(A,T)}r.B=function(T){return J(this,T).h},r.and=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)&T.i(v);return new a(D,this.h&T.h)},r.or=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)|T.i(v);return new a(D,this.h|T.h)},r.xor=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)^T.i(v);return new a(D,this.h^T.h)};function ce(T){let y=T.g.length+1,D=[];for(let v=0;v<y;v++)D[v]=T.i(v)<<1|T.i(v-1)>>>31;return new a(D,T.h)}function oe(T,y){let D=y>>5;y%=32;let v=T.g.length-D,A=[];for(let N=0;N<v;N++)A[N]=y>0?T.i(N+D)>>>y|T.i(N+D+1)<<32-y:T.i(N+D);return new a(A,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,df=H_.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,Fn=H_.Integer=a}).apply(typeof U_<"u"?U_:typeof self<"u"?self:typeof window<"u"?window:{});function We(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Ac=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ln={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var pf,Tv,li,gf,oo,bc,mf,Cf,Ef;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ac=="object"&&Ac];for(var B=0;B<u.length;++B){var d=u[B];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var d=n;u=u.split(".");for(var m=0;m<u.length-1;m++){var R=u[m];if(!(R in d))break e;d=d[R]}u=u[u.length-1],m=d[u],B=B(m),B!=m&&B!=null&&e(d,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var d=[],m;for(m in B)Object.prototype.hasOwnProperty.call(B,m)&&d.push([m,B[m]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,d){return u.call.apply(u.bind,arguments)}function l(u,B,d){return l=c,l.apply(null,arguments)}function h(u,B){var d=Array.prototype.slice.call(arguments,1);return function(){var m=d.slice();return m.push.apply(m,arguments),u.apply(this,m)}}function f(u,B){function d(){}d.prototype=B.prototype,u.Z=B.prototype,u.prototype=new d,u.prototype.constructor=u,u.Ob=function(m,R,k){for(var Q=Array(arguments.length-2),le=2;le<arguments.length;le++)Q[le-2]=arguments[le];return B.prototype[R].apply(m,Q)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function C(u){let B=u.length;if(B>0){let d=Array(B);for(let m=0;m<B;m++)d[m]=u[m];return d}return[]}function g(u,B){for(let m=1;m<arguments.length;m++){let R=arguments[m];var d=typeof R;if(d=d!="object"?d:R?Array.isArray(R)?"array":d:"null",d=="array"||d=="object"&&typeof R.length=="number"){d=u.length||0;let k=R.length||0;u.length=d+k;for(let Q=0;Q<k;Q++)u[d+Q]=R[Q]}else u.push(R)}}class S{constructor(B,d){this.i=B,this.j=d,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function O(u){a.setTimeout(()=>{throw u},0)}function U(){var u=T;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class z{constructor(){this.h=this.g=null}add(B,d){let m=H.get();m.set(B,d),this.h?this.h.next=m:this.g=m,this.h=m}}var H=new S(()=>new J,u=>u.reset());class J{constructor(){this.next=this.g=this.h=null}set(B,d){this.h=B,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let ce,oe=!1,T=new z,y=()=>{let u=Promise.resolve(void 0);ce=()=>{u.then(D)}};function D(){for(var u;u=U();){try{u.h.call(u.g)}catch(d){O(d)}var B=H;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}oe=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function A(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}A.prototype.h=function(){this.defaultPrevented=!0};var N=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let d=()=>{};a.addEventListener("test",d,B),a.removeEventListener("test",d,B)}catch{}return u})();function w(u){return/^[\s\xa0]*$/.test(u)}function It(u,B){A.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}f(It,A),It.prototype.init=function(u,B){let d=this.type=u.type,m=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(d=="mouseover"?B=u.fromElement:d=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&It.Z.h.call(this)},It.prototype.h=function(){It.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Ur="closure_listenable_"+(Math.random()*1e6|0),PT=0;function NT(u,B,d,m,R){this.listener=u,this.proxy=null,this.src=B,this.type=d,this.capture=!!m,this.ha=R,this.key=++PT,this.da=this.fa=!1}function Iu(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function Tu(u,B,d){for(let m in u)B.call(d,u[m],m,u)}function OT(u,B){for(let d in u)B.call(void 0,u[d],d,u)}function sC(u){let B={};for(let d in u)B[d]=u[d];return B}let iC="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function aC(u,B){let d,m;for(let R=1;R<arguments.length;R++){m=arguments[R];for(d in m)u[d]=m[d];for(let k=0;k<iC.length;k++)d=iC[k],Object.prototype.hasOwnProperty.call(m,d)&&(u[d]=m[d])}}function Au(u){this.src=u,this.g={},this.h=0}Au.prototype.add=function(u,B,d,m,R){let k=u.toString();u=this.g[k],u||(u=this.g[k]=[],this.h++);let Q=Mh(u,B,m,R);return Q>-1?(B=u[Q],d||(B.fa=!1)):(B=new NT(B,this.src,k,!!m,R),B.fa=d,u.push(B)),B};function Vh(u,B){let d=B.type;if(d in u.g){var m=u.g[d],R=Array.prototype.indexOf.call(m,B,void 0),k;(k=R>=0)&&Array.prototype.splice.call(m,R,1),k&&(Iu(B),u.g[d].length==0&&(delete u.g[d],u.h--))}}function Mh(u,B,d,m){for(let R=0;R<u.length;++R){let k=u[R];if(!k.da&&k.listener==B&&k.capture==!!d&&k.ha==m)return R}return-1}var Gh="closure_lm_"+(Math.random()*1e6|0),Uh={};function oC(u,B,d,m,R){if(Array.isArray(B)){for(let k=0;k<B.length;k++)oC(u,B[k],d,m,R);return null}return d=lC(d),u&&u[Ur]?u.J(B,d,o(m)?!!m.capture:!1,R):xT(u,B,d,!1,m,R)}function xT(u,B,d,m,R,k){if(!B)throw Error("Invalid event type");let Q=o(R)?!!R.capture:!!R,le=qh(u);if(le||(u[Gh]=le=new Au(u)),d=le.add(B,d,m,Q,k),d.proxy)return d;if(m=kT(),d.proxy=m,m.src=u,m.listener=d,u.addEventListener)N||(R=Q),R===void 0&&(R=!1),u.addEventListener(B.toString(),m,R);else if(u.attachEvent)u.attachEvent(cC(B.toString()),m);else if(u.addListener&&u.removeListener)u.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return d}function kT(){function u(d){return B.call(u.src,u.listener,d)}let B=FT;return u}function uC(u,B,d,m,R){if(Array.isArray(B))for(var k=0;k<B.length;k++)uC(u,B[k],d,m,R);else m=o(m)?!!m.capture:!!m,d=lC(d),u&&u[Ur]?(u=u.i,k=String(B).toString(),k in u.g&&(B=u.g[k],d=Mh(B,d,m,R),d>-1&&(Iu(B[d]),Array.prototype.splice.call(B,d,1),B.length==0&&(delete u.g[k],u.h--)))):u&&(u=qh(u))&&(B=u.g[B.toString()],u=-1,B&&(u=Mh(B,d,m,R)),(d=u>-1?B[u]:null)&&Hh(d))}function Hh(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[Ur])Vh(B.i,u);else{var d=u.type,m=u.proxy;B.removeEventListener?B.removeEventListener(d,m,u.capture):B.detachEvent?B.detachEvent(cC(d),m):B.addListener&&B.removeListener&&B.removeListener(m),(d=qh(B))?(Vh(d,u),d.h==0&&(d.src=null,B[Gh]=null)):Iu(u)}}}function cC(u){return u in Uh?Uh[u]:Uh[u]="on"+u}function FT(u,B){if(u.da)u=!0;else{B=new It(B,this);let d=u.listener,m=u.ha||u.src;u.fa&&Hh(u),u=d.call(m,B)}return u}function qh(u){return u=u[Gh],u instanceof Au?u:null}var jh="__closure_events_fn_"+(Math.random()*1e9>>>0);function lC(u){return typeof u=="function"?u:(u[jh]||(u[jh]=function(B){return u.handleEvent(B)}),u[jh])}function ut(){v.call(this),this.i=new Au(this),this.M=this,this.G=null}f(ut,v),ut.prototype[Ur]=!0,ut.prototype.removeEventListener=function(u,B,d,m){uC(this,u,B,d,m)};function mt(u,B){var d,m=u.G;if(m)for(d=[];m;m=m.G)d.push(m);if(u=u.M,m=B.type||B,typeof B=="string")B=new A(B,u);else if(B instanceof A)B.target=B.target||u;else{var R=B;B=new A(m,u),aC(B,R)}R=!0;let k,Q;if(d)for(Q=d.length-1;Q>=0;Q--)k=B.g=d[Q],R=bu(k,m,!0,B)&&R;if(k=B.g=u,R=bu(k,m,!0,B)&&R,R=bu(k,m,!1,B)&&R,d)for(Q=0;Q<d.length;Q++)k=B.g=d[Q],R=bu(k,m,!1,B)&&R}ut.prototype.N=function(){if(ut.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let d=u.g[B];for(let m=0;m<d.length;m++)Iu(d[m]);delete u.g[B],u.h--}}this.G=null},ut.prototype.J=function(u,B,d,m){return this.i.add(String(u),B,!1,d,m)},ut.prototype.K=function(u,B,d,m){return this.i.add(String(u),B,!0,d,m)};function bu(u,B,d,m){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let R=!0;for(let k=0;k<B.length;++k){let Q=B[k];if(Q&&!Q.da&&Q.capture==d){let le=Q.listener,He=Q.ha||Q.src;Q.fa&&Vh(u.i,Q),R=le.call(He,m)!==!1&&R}}return R&&!m.defaultPrevented}function LT(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function hC(u){u.g=LT(()=>{u.g=null,u.i&&(u.i=!1,hC(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class VT extends v{constructor(B,d){super(),this.m=B,this.l=d,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:hC(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function wa(u){v.call(this),this.h=u,this.g={}}f(wa,v);var BC=[];function fC(u){Tu(u.g,function(B,d){this.g.hasOwnProperty(d)&&Hh(B)},u),u.g={}}wa.prototype.N=function(){wa.Z.N.call(this),fC(this)},wa.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Kh=a.JSON.stringify,MT=a.JSON.parse,GT=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function dC(){}function pC(){}var Da={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Jh(){A.call(this,"d")}f(Jh,A);function zh(){A.call(this,"c")}f(zh,A);var Hr={},gC=null;function vu(){return gC=gC||new ut}Hr.Ia="serverreachability";function mC(u){A.call(this,Hr.Ia,u)}f(mC,A);function Ia(u){let B=vu();mt(B,new mC(B))}Hr.STAT_EVENT="statevent";function CC(u,B){A.call(this,Hr.STAT_EVENT,u),this.stat=B}f(CC,A);function Ct(u){let B=vu();mt(B,new CC(B,u))}Hr.Ja="timingevent";function EC(u,B){A.call(this,Hr.Ja,u),this.size=B}f(EC,A);function Ta(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function Aa(){this.g=!0}Aa.prototype.ua=function(){this.g=!1};function UT(u,B,d,m,R,k){u.info(function(){if(u.g)if(k){var Q="",le=k.split("&");for(let De=0;De<le.length;De++){var He=le[De].split("=");if(He.length>1){let Je=He[0];He=He[1];let hn=Je.split("_");Q=hn.length>=2&&hn[1]=="type"?Q+(Je+"="+He+"&"):Q+(Je+"=redacted&")}}}else Q=null;else Q=k;return"XMLHTTP REQ ("+m+") [attempt "+R+"]: "+B+`
`+d+`
`+Q})}function HT(u,B,d,m,R,k,Q){u.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+R+"]: "+B+`
`+d+`
`+k+" "+Q})}function Xs(u,B,d,m){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+jT(u,d)+(m?" "+m:"")})}function qT(u,B){u.info(function(){return"TIMEOUT: "+B})}Aa.prototype.info=function(){};function jT(u,B){if(!u.g)return B;if(!B)return null;try{let k=JSON.parse(B);if(k){for(u=0;u<k.length;u++)if(Array.isArray(k[u])){var d=k[u];if(!(d.length<2)){var m=d[1];if(Array.isArray(m)&&!(m.length<1)){var R=m[0];if(R!="noop"&&R!="stop"&&R!="close")for(let Q=1;Q<m.length;Q++)m[Q]=""}}}}return Kh(k)}catch{return B}}var Su={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},_C={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},yC;function Wh(){}f(Wh,dC),Wh.prototype.g=function(){return new XMLHttpRequest},yC=new Wh;function ba(u){return encodeURIComponent(String(u))}function KT(u){var B=1;u=u.split(":");let d=[];for(;B>0&&u.length;)d.push(u.shift()),B--;return u.length&&d.push(u.join(":")),d}function Zn(u,B,d,m){this.j=u,this.i=B,this.l=d,this.S=m||1,this.V=new wa(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new wC}function wC(){this.i=null,this.g="",this.h=!1}var DC={},Qh={};function $h(u,B,d){u.M=1,u.A=Pu(ln(B)),u.u=d,u.R=!0,IC(u,null)}function IC(u,B){u.F=Date.now(),Ru(u),u.B=ln(u.A);var d=u.B,m=u.S;Array.isArray(m)||(m=[String(m)]),LC(d.i,"t",m),u.C=0,d=u.j.L,u.h=new wC,u.g=tE(u.j,d?B:null,!u.u),u.P>0&&(u.O=new VT(l(u.Y,u,u.g),u.P)),B=u.V,d=u.g,m=u.ba;var R="readystatechange";Array.isArray(R)||(R&&(BC[0]=R.toString()),R=BC);for(let k=0;k<R.length;k++){let Q=oC(d,R[k],m||B.handleEvent,!1,B.h||B);if(!Q)break;B.g[Q.key]=Q}B=u.J?sC(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),Ia(),UT(u.i,u.v,u.B,u.l,u.S,u.u)}Zn.prototype.ba=function(u){u=u.target;let B=this.O;B&&nr(u)==3?B.j():this.Y(u)},Zn.prototype.Y=function(u){try{if(u==this.g)e:{let le=nr(this.g),He=this.g.ya(),De=this.g.ca();if(!(le<3)&&(le!=3||this.g&&(this.h.h||this.g.la()||jC(this.g)))){this.K||le!=4||He==7||(He==8||De<=0?Ia(3):Ia(2)),Yh(this);var B=this.g.ca();this.X=B;var d=JT(this);if(this.o=B==200,HT(this.i,this.v,this.B,this.l,this.S,le,B),this.o){if(this.U&&!this.L){t:{if(this.g){var m,R=this.g;if((m=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(m)){var k=m;break t}}k=null}if(u=k)Xs(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Xh(this,u);else{this.o=!1,this.m=3,Ct(12),qr(this),va(this);break e}}if(this.R){u=!0;let Je;for(;!this.K&&this.C<d.length;)if(Je=zT(this,d),Je==Qh){le==4&&(this.m=4,Ct(14),u=!1),Xs(this.i,this.l,null,"[Incomplete Response]");break}else if(Je==DC){this.m=4,Ct(15),Xs(this.i,this.l,d,"[Invalid Chunk]"),u=!1;break}else Xs(this.i,this.l,Je,null),Xh(this,Je);if(TC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),le!=4||d.length!=0||this.h.h||(this.m=1,Ct(16),u=!1),this.o=this.o&&u,!u)Xs(this.i,this.l,d,"[Invalid Chunked Response]"),qr(this),va(this);else if(d.length>0&&!this.W){this.W=!0;var Q=this.j;Q.g==this&&Q.aa&&!Q.P&&(Q.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),iB(Q),Q.P=!0,Ct(11))}}else Xs(this.i,this.l,d,null),Xh(this,d);le==4&&qr(this),this.o&&!this.K&&(le==4?YC(this.j,this):(this.o=!1,Ru(this)))}else o0(this.g),B==400&&d.indexOf("Unknown SID")>0?(this.m=3,Ct(12)):(this.m=0,Ct(13)),qr(this),va(this)}}}catch{}};function JT(u){if(!TC(u))return u.g.la();let B=jC(u.g);if(B==="")return"";let d="",m=B.length,R=nr(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return qr(u),va(u),"";u.h.i=new a.TextDecoder}for(let k=0;k<m;k++)u.h.h=!0,d+=u.h.i.decode(B[k],{stream:!(R&&k==m-1)});return B.length=0,u.h.g+=d,u.C=0,u.h.g}function TC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function zT(u,B){var d=u.C,m=B.indexOf(`
`,d);return m==-1?Qh:(d=Number(B.substring(d,m)),isNaN(d)?DC:(m+=1,m+d>B.length?Qh:(B=B.slice(m,m+d),u.C=m+d,B)))}Zn.prototype.cancel=function(){this.K=!0,qr(this)};function Ru(u){u.T=Date.now()+u.H,AC(u,u.H)}function AC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Ta(l(u.aa,u),B)}function Yh(u){u.D&&(a.clearTimeout(u.D),u.D=null)}Zn.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(qT(this.i,this.B),this.M!=2&&(Ia(),Ct(17)),qr(this),this.m=2,va(this)):AC(this,this.T-u)};function va(u){u.j.I==0||u.K||YC(u.j,u)}function qr(u){Yh(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,fC(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function Xh(u,B){try{var d=u.j;if(d.I!=0&&(d.g==u||Zh(d.h,u))){if(!u.L&&Zh(d.h,u)&&d.I==3){try{var m=d.Ba.g.parse(B)}catch{m=null}if(Array.isArray(m)&&m.length==3){var R=m;if(R[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<u.F)Lu(d),ku(d);else break e;sB(d),Ct(18)}}else d.xa=R[1],0<d.xa-d.K&&R[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=Ta(l(d.Va,d),6e3));SC(d.h)<=1&&d.ta&&(d.ta=void 0)}else Kr(d,11)}else if((u.L||d.g==u)&&Lu(d),!w(B))for(R=d.Ba.g.parse(B),B=0;B<R.length;B++){let De=R[B],Je=De[0];if(!(Je<=d.K))if(d.K=Je,De=De[1],d.I==2)if(De[0]=="c"){d.M=De[1],d.ba=De[2];let hn=De[3];hn!=null&&(d.ka=hn,d.j.info("VER="+d.ka));let Jr=De[4];Jr!=null&&(d.za=Jr,d.j.info("SVER="+d.za));let rr=De[5];rr!=null&&typeof rr=="number"&&rr>0&&(m=1.5*rr,d.O=m,d.j.info("backChannelRequestTimeoutMs_="+m)),m=d;let sr=u.g;if(sr){let Mu=sr.g?sr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Mu){var k=m.h;k.g||Mu.indexOf("spdy")==-1&&Mu.indexOf("quic")==-1&&Mu.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(eB(k,k.h),k.h=null))}if(m.G){let aB=sr.g?sr.g.getResponseHeader("X-HTTP-Session-Id"):null;aB&&(m.wa=aB,ve(m.J,m.G,aB))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-u.F,d.j.info("Handshake RTT: "+d.T+"ms")),m=d;var Q=u;if(m.na=eE(m,m.L?m.ba:null,m.W),Q.L){RC(m.h,Q);var le=Q,He=m.O;He&&(le.H=He),le.D&&(Yh(le),Ru(le)),m.g=Q}else QC(m);d.i.length>0&&Fu(d)}else De[0]!="stop"&&De[0]!="close"||Kr(d,7);else d.I==3&&(De[0]=="stop"||De[0]=="close"?De[0]=="stop"?Kr(d,7):rB(d):De[0]!="noop"&&d.l&&d.l.qa(De),d.A=0)}}Ia(4)}catch{}}var WT=class{constructor(u,B){this.g=u,this.map=B}};function bC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function vC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function SC(u){return u.h?1:u.g?u.g.size:0}function Zh(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function eB(u,B){u.g?u.g.add(B):u.h=B}function RC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}bC.prototype.cancel=function(){if(this.i=PC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function PC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let d of u.g.values())B=B.concat(d.G);return B}return C(u.i)}var NC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function QT(u,B){if(u){u=u.split("&");for(let d=0;d<u.length;d++){let m=u[d].indexOf("="),R,k=null;m>=0?(R=u[d].substring(0,m),k=u[d].substring(m+1)):R=u[d],B(R,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function er(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof er?(this.l=u.l,Sa(this,u.j),this.o=u.o,this.g=u.g,Ra(this,u.u),this.h=u.h,tB(this,VC(u.i)),this.m=u.m):u&&(B=String(u).match(NC))?(this.l=!1,Sa(this,B[1]||"",!0),this.o=Pa(B[2]||""),this.g=Pa(B[3]||"",!0),Ra(this,B[4]),this.h=Pa(B[5]||"",!0),tB(this,B[6]||"",!0),this.m=Pa(B[7]||"")):(this.l=!1,this.i=new Oa(null,this.l))}er.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(Na(B,OC,!0),":");var d=this.g;return(d||B=="file")&&(u.push("//"),(B=this.o)&&u.push(Na(B,OC,!0),"@"),u.push(ba(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&u.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&u.push("/"),u.push(Na(d,d.charAt(0)=="/"?XT:YT,!0))),(d=this.i.toString())&&u.push("?",d),(d=this.m)&&u.push("#",Na(d,e0)),u.join("")},er.prototype.resolve=function(u){let B=ln(this),d=!!u.j;d?Sa(B,u.j):d=!!u.o,d?B.o=u.o:d=!!u.g,d?B.g=u.g:d=u.u!=null;var m=u.h;if(d)Ra(B,u.u);else if(d=!!u.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var R=B.h.lastIndexOf("/");R!=-1&&(m=B.h.slice(0,R+1)+m)}if(R=m,R==".."||R==".")m="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){m=R.lastIndexOf("/",0)==0,R=R.split("/");let k=[];for(let Q=0;Q<R.length;){let le=R[Q++];le=="."?m&&Q==R.length&&k.push(""):le==".."?((k.length>1||k.length==1&&k[0]!="")&&k.pop(),m&&Q==R.length&&k.push("")):(k.push(le),m=!0)}m=k.join("/")}else m=R}return d?B.h=m:d=u.i.toString()!=="",d?tB(B,VC(u.i)):d=!!u.m,d&&(B.m=u.m),B};function ln(u){return new er(u)}function Sa(u,B,d){u.j=d?Pa(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function Ra(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function tB(u,B,d){B instanceof Oa?(u.i=B,t0(u.i,u.l)):(d||(B=Na(B,ZT)),u.i=new Oa(B,u.l))}function ve(u,B,d){u.i.set(B,d)}function Pu(u){return ve(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Pa(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Na(u,B,d){return typeof u=="string"?(u=encodeURI(u).replace(B,$T),d&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function $T(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var OC=/[#\/\?@]/g,YT=/[#\?:]/g,XT=/[#\?]/g,ZT=/[#\?@]/g,e0=/#/g;function Oa(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function jr(u){u.g||(u.g=new Map,u.h=0,u.i&&QT(u.i,function(B,d){u.add(decodeURIComponent(B.replace(/\+/g," ")),d)}))}r=Oa.prototype,r.add=function(u,B){jr(this),this.i=null,u=Zs(this,u);let d=this.g.get(u);return d||this.g.set(u,d=[]),d.push(B),this.h+=1,this};function xC(u,B){jr(u),B=Zs(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function kC(u,B){return jr(u),B=Zs(u,B),u.g.has(B)}r.forEach=function(u,B){jr(this),this.g.forEach(function(d,m){d.forEach(function(R){u.call(B,R,m,this)},this)},this)};function FC(u,B){jr(u);let d=[];if(typeof B=="string")kC(u,B)&&(d=d.concat(u.g.get(Zs(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)d=d.concat(u[B]);return d}r.set=function(u,B){return jr(this),this.i=null,u=Zs(this,u),kC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=FC(this,u),u.length>0?String(u[0]):B):B};function LC(u,B,d){xC(u,B),d.length>0&&(u.i=null,u.g.set(Zs(u,B),C(d)),u.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let m=0;m<B.length;m++){var d=B[m];let R=ba(d);d=FC(this,d);for(let k=0;k<d.length;k++){let Q=R;d[k]!==""&&(Q+="="+ba(d[k])),u.push(Q)}}return this.i=u.join("&")};function VC(u){let B=new Oa;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Zs(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function t0(u,B){B&&!u.j&&(jr(u),u.i=null,u.g.forEach(function(d,m){let R=m.toLowerCase();m!=R&&(xC(this,m),LC(this,R,d))},u)),u.j=B}function n0(u,B){let d=new Aa;if(a.Image){let m=new Image;m.onload=h(tr,d,"TestLoadImage: loaded",!0,B,m),m.onerror=h(tr,d,"TestLoadImage: error",!1,B,m),m.onabort=h(tr,d,"TestLoadImage: abort",!1,B,m),m.ontimeout=h(tr,d,"TestLoadImage: timeout",!1,B,m),a.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=u}else B(!1)}function r0(u,B){let d=new Aa,m=new AbortController,R=setTimeout(()=>{m.abort(),tr(d,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:m.signal}).then(k=>{clearTimeout(R),k.ok?tr(d,"TestPingServer: ok",!0,B):tr(d,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(R),tr(d,"TestPingServer: error",!1,B)})}function tr(u,B,d,m,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),m(d)}catch{}}function s0(){this.g=new GT}function Nu(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Nu,dC),Nu.prototype.g=function(){return new Ou(this.i,this.h)};function Ou(u,B){ut.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Ou,ut),r=Ou.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,ka(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,xa(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,ka(this)),this.g&&(this.readyState=3,ka(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;MC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function MC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?xa(this):ka(this),this.readyState==3&&MC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,xa(this))},r.Na=function(u){this.g&&(this.response=u,xa(this))},r.ga=function(){this.g&&xa(this)};function xa(u){u.readyState=4,u.l=null,u.j=null,u.B=null,ka(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var d=B.next();!d.done;)d=d.value,u.push(d[0]+": "+d[1]),d=B.next();return u.join(`\r
`)};function ka(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Ou.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function GC(u){let B="";return Tu(u,function(d,m){B+=m,B+=":",B+=d,B+=`\r
`}),B}function nB(u,B,d){e:{for(m in d){var m=!1;break e}m=!0}m||(d=GC(d),typeof u=="string"?d!=null&&ba(d):ve(u,B,d))}function Re(u){ut.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(Re,ut);var i0=/^https?$/i,a0=["POST","PUT"];r=Re.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,d,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():yC.g(),this.g.onreadystatechange=p(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(k){UC(this,k);return}if(u=d||"",d=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var R in m)d.set(R,m[R]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let k of m.keys())d.set(k,m.get(k));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(d.keys()).find(k=>k.toLowerCase()=="content-type"),R=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(a0,B,void 0)>=0)||m||R||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,Q]of d)this.g.setRequestHeader(k,Q);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(k){UC(this,k)}};function UC(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,HC(u),xu(u)}function HC(u){u.A||(u.A=!0,mt(u,"complete"),mt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,mt(this,"complete"),mt(this,"abort"),xu(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),xu(this,!0)),Re.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?qC(this):this.Xa())},r.Xa=function(){qC(this)};function qC(u){if(u.h&&typeof i<"u"){if(u.v&&nr(u)==4)setTimeout(u.Ca.bind(u),0);else if(mt(u,"readystatechange"),nr(u)==4){u.h=!1;try{let k=u.ca();e:switch(k){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var d;if(!(d=B)){var m;if(m=k===0){let Q=String(u.D).match(NC)[1]||null;!Q&&a.self&&a.self.location&&(Q=a.self.location.protocol.slice(0,-1)),m=!i0.test(Q?Q.toLowerCase():"")}d=m}if(d)mt(u,"complete"),mt(u,"success");else{u.o=6;try{var R=nr(u)>2?u.g.statusText:""}catch{R=""}u.l=R+" ["+u.ca()+"]",HC(u)}}finally{xu(u)}}}}function xu(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let d=u.g;u.g=null,B||mt(u,"ready");try{d.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function nr(u){return u.g?u.g.readyState:0}r.ca=function(){try{return nr(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),MT(B)}};function jC(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function o0(u){let B={};u=(u.g&&nr(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<u.length;m++){if(w(u[m]))continue;var d=KT(u[m]);let R=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let k=B[R]||[];B[R]=k,k.push(d)}OT(B,function(m){return m.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Fa(u,B,d){return d&&d.internalChannelParams&&d.internalChannelParams[u]||B}function KC(u){this.za=0,this.i=[],this.j=new Aa,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Fa("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Fa("baseRetryDelayMs",5e3,u),this.Za=Fa("retryDelaySeedMs",1e4,u),this.Ta=Fa("forwardChannelMaxRetries",2,u),this.va=Fa("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new bC(u&&u.concurrentRequestLimit),this.Ba=new s0,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=KC.prototype,r.ka=8,r.I=1,r.connect=function(u,B,d,m){Ct(0),this.W=u,this.H=B||{},d&&m!==void 0&&(this.H.OSID=d,this.H.OAID=m),this.F=this.X,this.J=eE(this,null,this.W),Fu(this)};function rB(u){if(JC(u),u.I==3){var B=u.V++,d=ln(u.J);if(ve(d,"SID",u.M),ve(d,"RID",B),ve(d,"TYPE","terminate"),La(u,d),B=new Zn(u,u.j,B),B.M=2,B.A=Pu(ln(d)),d=!1,a.navigator&&a.navigator.sendBeacon)try{d=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!d&&a.Image&&(new Image().src=B.A,d=!0),d||(B.g=tE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),Ru(B)}ZC(u)}function ku(u){u.g&&(iB(u),u.g.cancel(),u.g=null)}function JC(u){ku(u),u.v&&(a.clearTimeout(u.v),u.v=null),Lu(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function Fu(u){if(!vC(u.h)&&!u.m){u.m=!0;var B=u.Ea;ce||y(),oe||(ce(),oe=!0),T.add(B,u),u.D=0}}function u0(u,B){return SC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Ta(l(u.Ea,u,B),XC(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let R=new Zn(this,this.j,u),k=this.o;if(this.U&&(k?(k=sC(k),aC(k,this.U)):k=this.U),this.u!==null||this.R||(R.J=k,k=null),this.S)e:{for(var B=0,d=0;d<this.i.length;d++){t:{var m=this.i[d];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(B+=m,B>4096){B=d;break e}if(B===4096||d===this.i.length-1){B=d+1;break e}}B=1e3}else B=1e3;B=WC(this,R,B),d=ln(this.J),ve(d,"RID",u),ve(d,"CVER",22),this.G&&ve(d,"X-HTTP-Session-Id",this.G),La(this,d),k&&(this.R?B="headers="+ba(GC(k))+"&"+B:this.u&&nB(d,this.u,k)),eB(this.h,R),this.Ra&&ve(d,"TYPE","init"),this.S?(ve(d,"$req",B),ve(d,"SID","null"),R.U=!0,$h(R,d,null)):$h(R,d,B),this.I=2}}else this.I==3&&(u?zC(this,u):this.i.length==0||vC(this.h)||zC(this))};function zC(u,B){var d;B?d=B.l:d=u.V++;let m=ln(u.J);ve(m,"SID",u.M),ve(m,"RID",d),ve(m,"AID",u.K),La(u,m),u.u&&u.o&&nB(m,u.u,u.o),d=new Zn(u,u.j,d,u.D+1),u.u===null&&(d.J=u.o),B&&(u.i=B.G.concat(u.i)),B=WC(u,d,1e3),d.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),eB(u.h,d),$h(d,m,B)}function La(u,B){u.H&&Tu(u.H,function(d,m){ve(B,m,d)}),u.l&&Tu({},function(d,m){ve(B,m,d)})}function WC(u,B,d){d=Math.min(u.i.length,d);let m=u.l?l(u.l.Ka,u.l,u):null;e:{var R=u.i;let le=-1;for(;;){let He=["count="+d];le==-1?d>0?(le=R[0].g,He.push("ofs="+le)):le=0:He.push("ofs="+le);let De=!0;for(let Je=0;Je<d;Je++){var k=R[Je].g;let hn=R[Je].map;if(k-=le,k<0)le=Math.max(0,R[Je].g-100),De=!1;else try{k="req"+k+"_"||"";try{var Q=hn instanceof Map?hn:Object.entries(hn);for(let[Jr,rr]of Q){let sr=rr;o(rr)&&(sr=Kh(rr)),He.push(k+Jr+"="+encodeURIComponent(sr))}}catch(Jr){throw He.push(k+"type="+encodeURIComponent("_badmap")),Jr}}catch{m&&m(hn)}}if(De){Q=He.join("&");break e}}Q=void 0}return u=u.i.splice(0,d),B.G=u,Q}function QC(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;ce||y(),oe||(ce(),oe=!0),T.add(B,u),u.A=0}}function sB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Ta(l(u.Da,u),XC(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,$C(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Ta(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Ct(10),ku(this),$C(this))};function iB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function $C(u){u.g=new Zn(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=ln(u.na);ve(B,"RID","rpc"),ve(B,"SID",u.M),ve(B,"AID",u.K),ve(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&ve(B,"TO",u.ia),ve(B,"TYPE","xmlhttp"),La(u,B),u.u&&u.o&&nB(B,u.u,u.o),u.O&&(u.g.H=u.O);var d=u.g;u=u.ba,d.M=1,d.A=Pu(ln(B)),d.u=null,d.R=!0,IC(d,u)}r.Va=function(){this.C!=null&&(this.C=null,ku(this),sB(this),Ct(19))};function Lu(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function YC(u,B){var d=null;if(u.g==B){Lu(u),iB(u),u.g=null;var m=2}else if(Zh(u.h,B))d=B.G,RC(u.h,B),m=1;else return;if(u.I!=0){if(B.o)if(m==1){d=B.u?B.u.length:0,B=Date.now()-B.F;var R=u.D;m=vu(),mt(m,new EC(m,d)),Fu(u)}else QC(u);else if(R=B.m,R==3||R==0&&B.X>0||!(m==1&&u0(u,B)||m==2&&sB(u)))switch(d&&d.length>0&&(B=u.h,B.i=B.i.concat(d)),R){case 1:Kr(u,5);break;case 4:Kr(u,10);break;case 3:Kr(u,6);break;default:Kr(u,2)}}}function XC(u,B){let d=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(d*=2),d*B}function Kr(u,B){if(u.j.info("Error code "+B),B==2){var d=l(u.bb,u),m=u.Ua;let R=!m;m=new er(m||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Sa(m,"https"),Pu(m),R?n0(m.toString(),d):r0(m.toString(),d)}else Ct(2);u.I=0,u.l&&u.l.pa(B),ZC(u),JC(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Ct(2)):(this.j.info("Failed to ping google.com"),Ct(1))};function ZC(u){if(u.I=0,u.ja=[],u.l){let B=PC(u.h);(B.length!=0||u.i.length!=0)&&(g(u.ja,B),g(u.ja,u.i),u.h.i.length=0,C(u.i),u.i.length=0),u.l.oa()}}function eE(u,B,d){var m=d instanceof er?ln(d):new er(d);if(m.g!="")B&&(m.g=B+"."+m.g),Ra(m,m.u);else{var R=a.location;m=R.protocol,B=B?B+"."+R.hostname:R.hostname,R=+R.port;let k=new er(null);m&&Sa(k,m),B&&(k.g=B),R&&Ra(k,R),d&&(k.h=d),m=k}return d=u.G,B=u.wa,d&&B&&ve(m,d,B),ve(m,"VER",u.ka),La(u,m),m}function tE(u,B,d){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new Re(new Nu({ab:d})):new Re(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function nE(){}r=nE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function Vu(){}Vu.prototype.g=function(u,B){return new Pt(u,B)};function Pt(u,B){ut.call(this),this.g=new KC(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!w(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!w(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new ei(this)}f(Pt,ut),Pt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Pt.prototype.close=function(){rB(this.g)},Pt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var d={};d.__data__=u,u=d}else this.v&&(d={},d.__data__=Kh(u),u=d);B.i.push(new WT(B.Ya++,u)),B.I==3&&Fu(B)},Pt.prototype.N=function(){this.g.l=null,delete this.j,rB(this.g),delete this.g,Pt.Z.N.call(this)};function rE(u){Jh.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let d in B){u=d;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}f(rE,Jh);function sE(){zh.call(this),this.status=1}f(sE,zh);function ei(u){this.g=u}f(ei,nE),ei.prototype.ra=function(){mt(this.g,"a")},ei.prototype.qa=function(u){mt(this.g,new rE(u))},ei.prototype.pa=function(u){mt(this.g,new sE)},ei.prototype.oa=function(){mt(this.g,"b")},Vu.prototype.createWebChannel=Vu.prototype.g,Pt.prototype.send=Pt.prototype.o,Pt.prototype.open=Pt.prototype.m,Pt.prototype.close=Pt.prototype.close,Ef=Ln.createWebChannelTransport=function(){return new Vu},Cf=Ln.getStatEventTarget=function(){return vu()},mf=Ln.Event=Hr,bc=Ln.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Su.NO_ERROR=0,Su.TIMEOUT=8,Su.HTTP_ERROR=6,oo=Ln.ErrorCode=Su,_C.COMPLETE="complete",gf=Ln.EventType=_C,pC.EventType=Da,Da.OPEN="a",Da.CLOSE="b",Da.ERROR="c",Da.MESSAGE="d",ut.prototype.listen=ut.prototype.J,li=Ln.WebChannel=pC,Tv=Ln.FetchXmlHttpFactory=Nu,Re.prototype.listenOnce=Re.prototype.K,Re.prototype.getLastError=Re.prototype.Ha,Re.prototype.getLastErrorCode=Re.prototype.ya,Re.prototype.getStatus=Re.prototype.ca,Re.prototype.getResponseJson=Re.prototype.La,Re.prototype.getResponseText=Re.prototype.la,Re.prototype.send=Re.prototype.ea,Re.prototype.setWithCredentials=Re.prototype.Fa,pf=Ln.XhrIo=Re}).apply(typeof Ac<"u"?Ac:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.12.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var V=class as{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=as.CLASS_NL|as.DOT_NL;static PERL=as.CLASS_NL|as.ONE_LINE|as.PERL_X|as.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2},st={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ho=128,If=new Int32Array(ho),Tf=new Int32Array(ho),vc=65535;for(let r=0;r<ho;r++)r>=97&&r<=122?If[r]=r-32:If[r]=r,r>=65&&r<=90?Tf[r]=r+32:Tf[r]=r;var M=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<ho)return If[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>vc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>vc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<ho)return Tf[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>vc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>vc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},E=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},Av="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Ey=new Uint8Array(256);for(let r=0;r<64;r++)Ey[Av.charCodeAt(r)]=r;var _y=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Ey[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},_=(r,e)=>{let t=_y(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},bv=r=>{let e=_y(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},Sc=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Ot=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=bv("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new E(_("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Sc({C:()=>new E(_("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new E(_("AfgDgB",!0)),Cf:()=>new E(_("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new E(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new E(_("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new E(_("gg2B--B",!0)),L:()=>new E(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new E(_("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new E(_("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new E(_("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new E(_("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new E(_("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new E(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new E(_("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new E(_("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new E(_("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new E(_("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new E(_("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new E(_("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new E(_("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new E(_("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new E(_("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new E(_("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new E(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new E(_("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new E(_("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new E(_("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new E(_("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new E(_("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new E(_("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new E(_("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new E(_("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new E(_("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new E(_("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new E(_("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new E(_("ohIA",!0)),Zp:()=>new E(_("phIA",!0)),Zs:()=>new E(_("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new E(_("wBJIFbF",!0)),Alphabetic:()=>new E(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new E(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new E(_("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new E(_("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new E(_("7-8DE",!0)),Emoji_Modifier_Base:()=>new E(_("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new E(_("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new E(_("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new E(_("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new E(_("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new E(_("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new E(_("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new E(_("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new E(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new E(_("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Sc({Adlam:()=>new E(_("go6DrCFJFB",!0)),Ahom:()=>new E(_("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new E(_("ggxCmS",!0)),Arabic:()=>new E(_("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new E(_("xpBlBDxBDCks9BE",!0)),Avestan:()=>new E(_("g4iC1BEG",!0)),Balinese:()=>new E(_("g4GsCCxB",!0)),Bamum:()=>new E(_("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new E(_("w26CdDF",!0)),Batak:()=>new E(_("g+GzBJD",!0)),Bengali:()=>new E(_("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new E(_("g17CYDY",!0)),Bhaiksuki:()=>new E(_("ggnCICsBCNLc",!0)),Bopomofo:()=>new E(_("qXB6wLqBxDf",!0)),Brahmi:()=>new E(_("ggkCtCFjBKA",!0)),Braille:()=>new E(_("ggK-H",!0)),Buginese:()=>new E(_("gwGbDB",!0)),Buhid:()=>new E(_("g6FT",!0)),Canadian_Aboriginal:()=>new E(_("ggF-TxRlC7tgCP",!0)),Carian:()=>new E(_("g1gCwB",!0)),Caucasian_Albanian:()=>new E(_("wphCzBMA",!0)),Chakma:()=>new E(_("gokC0BCR",!0)),Cham:()=>new E(_("gwqB2BKNDJDD",!0)),Cherokee:()=>new E(_("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new E(_("w9jCb",!0)),Common:()=>new E(_("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new E(_("ifNxkKzDGG",!0)),Cuneiform:()=>new E(_("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new E(_("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new E(_("w8rCiD",!0)),Cyrillic:()=>new E(_("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new E(_("gghCvC",!0)),Devanagari:()=>new E(_("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new E(_("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new E(_("ggmC7B",!0)),Duployan:()=>new E(_("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new E(_("ggsC1iBL68D",!0)),Elbasan:()=>new E(_("gohCnB",!0)),Elymaic:()=>new E(_("g-jCW",!0)),Ethiopic:()=>new E(_("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new E(_("gqjClBEcJB",!0)),Georgian:()=>new E(_("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new E(_("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new E(_("w5gCa",!0)),Grantha:()=>new E(_("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new E(_("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new E(_("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new E(_("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new E(_("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new E(_("go4C5B",!0)),Han:()=>new E(_("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new E(_("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new E(_("gojCnBJJ",!0)),Hanunoo:()=>new E(_("g5FU",!0)),Hatran:()=>new E(_("gniCSCBGE",!0)),Hebrew:()=>new E(_("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new E(_("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new E(_("giiCVCI",!0)),Inherited:()=>new E(_("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new E(_("g7iCSGH",!0)),Inscriptional_Parthian:()=>new E(_("g6iCVDH",!0)),Javanese:()=>new E(_("gsqBtCDJFB",!0)),Kaithi:()=>new E(_("gkkCiCLA",!0)),Kannada:()=>new E(_("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new E(_("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new E(_("g4nCQCoBEc",!0)),Kayah_Li:()=>new E(_("goqBtBCA",!0)),Kharoshthi:()=>new E(_("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new E(_("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new E(_("g8F9CDJHJnPf",!0)),Khojki:()=>new E(_("gwkCRCuB",!0)),Khudawadi:()=>new E(_("w1kC6BGJ",!0)),Kirat_Rai:()=>new E(_("gq7C5B",!0)),Lao:()=>new E(_("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new E(_("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new E(_("ggH3BEOEC",!0)),Limbu:()=>new E(_("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new E(_("gwhC2JKVLH",!0)),Linear_B:()=>new E(_("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new E(_("wmpBvBx1eA",!0)),Lycian:()=>new E(_("g0gCc",!0)),Lydian:()=>new E(_("gpiCZGA",!0)),Mahajani:()=>new E(_("wqkCmB",!0)),Makasar:()=>new E(_("g3nCY",!0)),Malayalam:()=>new E(_("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new E(_("giCbDA",!0)),Manichaean:()=>new E(_("g2iCmBFL",!0)),Marchen:()=>new E(_("wjnCfDVCN",!0)),Masaram_Gondi:()=>new E(_("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new E(_("gy7C6C",!0)),Meetei_Mayek:()=>new E(_("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new E(_("gg6DkGDP",!0)),Meroitic_Cursive:()=>new E(_("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new E(_("gsiCf",!0)),Miao:()=>new E(_("g47CqCF4BIQ",!0)),Modi:()=>new E(_("gwlCkCMJ",!0)),Mongolian:()=>new E(_("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new E(_("gy6CeCJFB",!0)),Multani:()=>new E(_("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new E(_("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new E(_("gkiCeJI",!0)),Nag_Mundari:()=>new E(_("wm5DpB",!0)),Nandinagari:()=>new E(_("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new E(_("gsGrBFZHKEB",!0)),Newa:()=>new E(_("gglC7CCE",!0)),Nko:()=>new E(_("g+B6BDC",!0)),Nushu:()=>new E(_("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new E(_("go4DsBENDJFB",!0)),Ogham:()=>new E(_("g0Fc",!0)),Ol_Chiki:()=>new E(_("wiHvB",!0)),Ol_Onal:()=>new E(_("wu5DqBFA",!0)),Old_Hungarian:()=>new E(_("gkjCyBOyBIF",!0)),Old_Italic:()=>new E(_("g4gCjBKC",!0)),Old_North_Arabian:()=>new E(_("g0iCf",!0)),Old_Permic:()=>new E(_("w6gCqB",!0)),Old_Persian:()=>new E(_("g9gCjBFN",!0)),Old_Sogdian:()=>new E(_("g4jCnB",!0)),Old_South_Arabian:()=>new E(_("gziCf",!0)),Old_Turkic:()=>new E(_("ggjCoC",!0)),Old_Uyghur:()=>new E(_("w7jCZ",!0)),Oriya:()=>new E(_("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new E(_("wlhCjBFjB",!0)),Osmanya:()=>new E(_("gkhCdDJ",!0)),Pahawh_Hmong:()=>new E(_("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new E(_("gjiCf",!0)),Pau_Cin_Hau:()=>new E(_("g2mC4B",!0)),Phags_Pa:()=>new E(_("giqB3B",!0)),Phoenician:()=>new E(_("goiCbEA",!0)),Psalter_Pahlavi:()=>new E(_("g8iCRIDNG",!0)),Rejang:()=>new E(_("wpqBjBMA",!0)),Runic:()=>new E(_("g1FqCEK",!0)),Samaritan:()=>new E(_("ggCtBDO",!0)),Saurashtra:()=>new E(_("gkqBlCJL",!0)),Sharada:()=>new E(_("gskC-ChsCH",!0)),Shavian:()=>new E(_("wihCvB",!0)),Siddham:()=>new E(_("gslC1BDlB",!0)),Sidetic:()=>new E(_("gqiCZ",!0)),SignWriting:()=>new E(_("gg2DrUQECO",!0)),Sinhala:()=>new E(_("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new E(_("w5jCpB",!0)),Sora_Sompeng:()=>new E(_("wmkCYIJ",!0)),Soyombo:()=>new E(_("wymCyC",!0)),Sundanese:()=>new E(_("g8G-BhIH",!0)),Sunuwar:()=>new E(_("g+mChBPJ",!0)),Syloti_Nagri:()=>new E(_("ggqBsB",!0)),Syriac:()=>new E(_("g4BNC7BDCxIK",!0)),Tagalog:()=>new E(_("g4FVKA",!0)),Tagbanwa:()=>new E(_("g7FMCCCB",!0)),Tai_Le:()=>new E(_("wqGdDE",!0)),Tai_Tham:()=>new E(_("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new E(_("g0qBiCZE",!0)),Tai_Yo:()=>new E(_("g25DeCVJB",!0)),Takri:()=>new E(_("g0lC5BHJ",!0)),Tamil:()=>new E(_("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new E(_("wz6CuCCJ",!0)),Tangut:()=>new E(_("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new E(_("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new E(_("g8BxB",!0)),Thai:()=>new E(_("hwD5BGb",!0)),Tibetan:()=>new E(_("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new E(_("wpL3BIBPA",!0)),Tirhuta:()=>new E(_("gklCnCJJ",!0)),Todhri:()=>new E(_("guhCzB",!0)),Tolong_Siki:()=>new E(_("wtnCrBFJ",!0)),Toto:()=>new E(_("w04De",!0)),Tulu_Tigalari:()=>new E(_("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new E(_("g8gCdCA",!0)),Unknown:()=>new E(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new E(_("gopBrJ",!0)),Vithkuqi:()=>new E(_("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new E(_("g24D5BGA",!0)),Warang_Citi:()=>new E(_("glmCyCNA",!0)),Yezidi:()=>new E(_("g0jCpBCCDB",!0)),Yi:()=>new E(_("ggoBskBE2B",!0)),Zanabazar_Square:()=>new E(_("gwmCnC",!0))});static FOLD_CATEGORIES=new Sc({L:()=>new E(_("laA",!0)),LC:()=>new E(_("laA",!0)),Ll:()=>new E(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new E(_("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new E(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new E(_("5cgBgBlgHAB",!1)),Mn:()=>new E(_("5cgBgBlgHAB",!1)),Emoji:()=>new E(_("8mJA",!0)),Extended_Pictographic:()=>new E(_("8mJA",!0)),Lowercase:()=>new E(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new E(_("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new E(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Sc({Common:()=>new E(_("8cgBgB",!1)),Greek:()=>new E(_("1FwUwU",!1)),Inherited:()=>new E(_("5cgBgBlgHAB",!1))})},Y=class bt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===bt.RUNE_ERROR||e>=bt.MIN_HIGH_SURROGATE&&e<=bt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=bt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&bt.is32(e,t)}static isPrint(e){return e<=bt.MAX_LATIN1?e>=32&&e<bt.MAX_ASCII||e>=161&&e!==173:bt.is(Ot.Print,e)}static simpleFold(e){if(Ot.CASE_ORBIT.has(e))return Ot.CASE_ORBIT.get(e);if(e<=bt.MAX_ASCII){let t=M.toLowerCase(e);return t!==e?t:M.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=bt.MAX_ASCII&&t<=bt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=bt.simpleFold(e);n!==e;n=bt.simpleFold(n))if(n===t)return!0;return!1}},Bo=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Ce=class extends Bo{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},co=class extends Bo{constructor(r){super(r),this.name="RE2JSCompileException"}},At=class extends Bo{constructor(r){super(r),this.name="RE2JSGroupException"}},yy=class extends Bo{constructor(r){super(r),this.name="RE2JSFlagsException"}},Fc=class extends Bo{constructor(r){super(r),this.name="RE2JSInternalException"}},Sf=256,wy=new Uint8Array(Sf);for(let r=0;r<Sf;r++)wy[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var _f=null,yf=null,W=class Qe{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!Qe.isString(e))throw new TypeError(`The pattern must be a string, not ${Qe.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!Qe.isString(e)&&!Qe.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Qe.typeName(e)}`)}static checkFlags(e){let t=st.MULTILINE|st.DOTALL|st.CASE_INSENSITIVE|st.DISABLE_UNICODE_GROUPS|st.LONGEST_MATCH|st.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new yy("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return M.CODES[0]<=e&&e<=M.CODES[9]||M.CODES.a<=e&&e<=M.CODES.z||M.CODES.A<=e&&e<=M.CODES.Z}static unhex(e){return M.CODES[0]<=e&&e<=M.CODES[9]?e-M.CODES[0]:M.CODES.a<=e&&e<=M.CODES.f?e-M.CODES.a+10:M.CODES.A<=e&&e<=M.CODES.F?e-M.CODES.A+10:-1}static escapeRune(e){let t="";if(Y.isPrint(e))Qe.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case M.CODES['"']:t+='\\"';break;case M.CODES["\\"]:t+="\\\\";break;case M.CODES["	"]:t+="\\t";break;case M.CODES[`
`]:t+="\\n";break;case M.CODES["\r"]:t+="\\r";break;case M.CODES["\b"]:t+="\\b";break;case M.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>Y.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Sf?wy[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Qe.EMPTY_BEGIN_TEXT|Qe.EMPTY_BEGIN_LINE),e===10&&(n|=Qe.EMPTY_BEGIN_LINE),t<0&&(n|=Qe.EMPTY_END_TEXT|Qe.EMPTY_END_LINE),t===10&&(n|=Qe.EMPTY_END_LINE),Qe.isWordRune(e)!==Qe.isWordRune(t)?n|=Qe.EMPTY_WORD_BOUNDARY:n|=Qe.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return e.split("").map(t=>Qe.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>Y.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return _f||(_f=new TextEncoder),_f.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===Y.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===Y.MIN_LOW_SURROGATE?(i=Y.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){yf||(yf=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return yf.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-Y.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(Y.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(Y.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Dy=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},ls=class Af{static Encoding=Dy(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Af.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Af.Encoding.UTF_16}},q_=class extends ls{constructor(r=null){super(),this.bytes=r}getEncoding(){return ls.Encoding.UTF_8}asCharSequence(){return W.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},vv=class extends ls{constructor(r=null){super(),this.charSequence=r}getEncoding(){return ls.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return W.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},cs=class{static utf16(r){return W.checkInput(r),new vv(r)}static utf8(r){return W.isByteArray(r)?new q_(r):new q_(W.stringToUtf8ByteArray(r))}},Et=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},Sv=class hi extends Et{static RUNE_ERROR_STEP=Y.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length){super(),this.bytes=e,this.start=t,this.end=n}hasString(e,t){let n=e.bytes;if(n.length===0)return!0;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return Et.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return hi.RUNE_ERROR_STEP;if(e+n>this.end)return hi.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return hi.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return hi.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return hi.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:Y.RUNE_ERROR}}let n=e<this.end?this.step(e-this.start)>>3:-1;return W.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},Rv=class extends Et{constructor(r,e=0,t=r.length){super(),this.charSequence=r,this.start=e,this.end=t}hasString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length}hasAnyString(r,e){return r.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(r){if(r+=this.start,r>=this.end)return Et.EOF();let e=this.charSequence.charCodeAt(r);if(e<Y.MIN_HIGH_SURROGATE||e>Y.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=Y.MIN_LOW_SURROGATE&&t<=Y.MAX_LOW_SURROGATE?(e-Y.MIN_HIGH_SURROGATE)*1024+(t-Y.MIN_LOW_SURROGATE)+Y.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.end?this.charSequence.charCodeAt(r):-1;return W.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Ie=class{static fromUTF8(r,e=0,t=r.length){return new Sv(r,e,t)}static fromUTF16(r,e=0,t=void 0){return W.checkInput(r),new Rv(r,e,t??r.length)}},j_=class Iy{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===M.CODES["\\"]||s===M.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===M.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,t instanceof ls?this.resetMatcherInput(t):W.isByteArray(t)?this.resetMatcherInput(cs.utf8(t)):this.resetMatcherInput(cs.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof ls||(W.isByteArray(e)?e=cs.utf8(e):e=cs.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new At(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new At(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new At(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new At("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new At(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new At("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,n=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!n[0])throw new At("inconsistency in matching group data");this.groups=n[1],this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new At(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Ie.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ie.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?W.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===M.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new At("character to be escaped is missing");n=i,i++;continue}if(a===M.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new At("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(M.CODES[0]<=o&&o<=M.CODES[9]){let c=o-M.CODES[0],l=i+2;for(;l<s;l++){let f=e.codePointAt(l);if(f<M.CODES[0]||f>M.CODES[9]||c*10+f-M.CODES[0]>this.patternGroupCount)break;c=c*10+f-M.CODES[0]}if(c>this.patternGroupCount)throw new At(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===M.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==M.CODES["}"];)c++;if(c>=s)throw new At("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new At("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=a=>a>=48&&a<=57,n=this.patternGroupCount,s="",i=0;for(;i<e.length;){let a=e.indexOf("$",i);if(a<0)break;s+=e.substring(i,a),i=a;let o=e.charCodeAt(i+1);if(o===M.CODES.$)s+="$",i+=2;else if(o===M.CODES["&"])s+=this.group(0),i+=2;else if(o===M.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(o===M.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(o)){let c=1,l=o-48,h=e.charCodeAt(i+2);if(t(h)&&l*10+h-48<=n&&(c=2,l=l*10+h-48),l>=1&&l<=n){let f=this.group(l);f!==null&&(s+=f)}else s+=e.substring(i,i+1+c);i+=1+c}else if(o===M.CODES["<"]&&this.hasNamedGroups){let c=e.indexOf(">",i+2);if(c<0)s+="$<",i+=2;else{let l=e.substring(i+2,c);if(Object.hasOwn(this.namedGroups,l)){let h=this.group(l);h!==null&&(s+=h)}i=c+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){let s="";this.reset();let i=typeof e=="function",a=null;if(i){if(this.groupCount()>=Iy.MAX_REPLACER_ARGS)throw new At("Too many capture groups to safely invoke replacer function");a=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,a):this.appendReplacement(e,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},x=class $e{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return $e.RUNE<=e&&e<=$e.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=W.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?Y.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?Y.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case $e.ALT:return`alt -> ${this.out}, ${this.arg}`;case $e.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case $e.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case $e.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case $e.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case $e.FAIL:return"fail";case $e.NOP:return`nop -> ${this.out}`;case $e.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case $e.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case $e.RUNE:return this.runes===null?"rune <null>":["rune ",$e.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case $e.RUNE1:return`rune1 ${$e.escapeRunes(this.runes)} -> ${this.out}`;case $e.RUNE_ANY:return`any -> ${this.out}`;case $e.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},K_=class Ty{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Ty.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Pv=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Ay=class by{static fromRE2(e){let t=new by;return t.prog=e.prog,t.re2=e,t.q0=new K_(t.prog.numInst()),t.q1=new K_(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?W.emptyInts():W.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===W.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,f=this.q0,p=this.q1,C=e.step(c),g=C>>3,S=C&7,O=-1,U=0;C!==Et.EOF()&&(C=e.step(c+S),O=C>>3,U=C&7);let z;for(c===0?z=W.emptyOpContext(-1,g):z=e.context(c),a&&(l?this.restoreLookbehinds(s,f,z):this.spawnLookbehinds(f,c,z));;){if(f.mainThreads===0){if((i&W.EMPTY_BEGIN_TEXT)!==0&&c!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&c!==0||this.matched)break;if(this.prog.numLb===0&&f.isEmpty()&&this.re2.prefix.length!==0&&O!==this.re2.prefixRune&&e.canCheckPrefix()){let ce=e.index(this.re2,c);if(ce<0)break;c+=ce,C=e.step(c),g=C>>3,S=C&7,C=e.step(c+S),O=C>>3,U=C&7,z=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,f,c),h=!1),!this.matched&&(c===0||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(f,this.prog.start,c,this.matchcap,0,z)));let H=c+S;if(z=e.context(H),this.step(f,p,c,H,g,z,n,c===e.endPos()),S===0||this.ncap===0&&this.matched)break;c+=S,g=O,S=U,g!==-1&&(C=e.step(c+S),O=C>>3,U=C&7);let J=f;f=p,p=J}return f.clear(),p.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===W.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,f=l&7,p=-1,C=0;l!==Et.EOF()&&(l=e.step(i+f),p=l>>3,C=l&7);let g=i===0?W.emptyOpContext(-1,h):e.context(i),S=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((s&W.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let O=i+f;g=e.context(O);for(let z=0;z<o.size;z++){let H=o.densePcs[z],J=this.prog.inst[H],ce=z*this.ncap,oe=!1;switch(J.op){case x.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;S.add(J.arg);break;case x.RUNE:oe=J.matchRune(h);break;case x.RUNE1:oe=h===J.runes[0];break;case x.RUNE_ANY:oe=!0;break;case x.RUNE_ANY_NOT_NL:oe=h!==10;break;default:continue}oe&&this.add(c,J.out,O,o.denseCaps,ce,g)}if(o.clear(),f===0)break;i+=f,h=p,f=C,h!==-1&&(l=e.step(i+f),p=l>>3,C=l&7);let U=o;o=c,c=U}return c.clear(),Array.from(S).sort((O,U)=>O-U)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let f=e.densePcs[h],p=h*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[p])continue;let C=this.prog.inst[f],g=!1;switch(C.op){case x.MATCH:if(o===V.ANCHOR_BOTH&&!c)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)){e.denseCaps[p+1]=n;for(let S=0;S<this.ncap;S++)this.matchcap[S]=e.denseCaps[p+S]}l||(e.size=0),this.matched=!0;break;case x.RUNE:g=C.matchRune(i);break;case x.RUNE1:g=i===C.runes[0];break;case x.RUNE_ANY:g=!0;break;case x.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,C.out,s,e.denseCaps,p,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&x.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),f=this.prog.inst[t];switch(f.op){case x.FAIL:t=0;break;case x.ALT:case x.ALT_MATCH:o[c++]=f.arg,o[c++]=0,t=f.out;break;case x.EMPTY_WIDTH:t=(f.arg&~a)===0?f.out:0;break;case x.NOP:t=f.out;break;case x.CAPTURE:f.arg<this.ncap&&(o[c++]=-f.arg-1,o[c++]=s[i+f.arg],s[i+f.arg]=n),t=f.out;break;case x.LB_WRITE:this.lbTable[Math.abs(f.arg)]=n,t=f.out;break;case x.LB_CHECK:f.arg>0?t=this.lbTable[f.arg]===n?f.out:0:t=this.lbTable[-f.arg]!==n?f.out:0;break;case x.MATCH:case x.RUNE:case x.RUNE1:case x.RUNE_ANY:case x.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let p=h*this.ncap;p+this.ncap>e.denseCaps.length&&e.growCaps(p+this.ncap);for(let C=0;C<this.ncap;C++)e.denseCaps[p+C]=s[i+C]}t=0;break;default:throw new Fc("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},Nv=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},J_=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},z_=(r,e,t,n)=>r.flag===t&&J_(r.nfaStates,e)&&J_(r.matchIDs,n),wf=[],uo=-1,Rc=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Rf.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Rf=class Ye{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===x.LB_WRITE||s===x.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case x.RUNE:case x.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let a=Y.simpleFold(i.runes[0]);a!==i.runes[0];a=Y.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case x.RUNE_ANY_NOT_NL:t(10,10);break;case x.EMPTY_WIDTH:(i.arg&(W.EMPTY_BEGIN_LINE|W.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(W.EMPTY_WORD_BOUNDARY|W.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(Y.MAX_LATIN1+1);for(let s=0;s<=Y.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=Y.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case x.ALT:case x.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case x.NOP:case x.CAPTURE:s.push(o.out);break;case x.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=Nv(e,t,n),i=this.stateCache.get(s);if(i instanceof Rc){if(z_(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(z_(i[c],e,t,n))return i[c]}let a=Ye.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new Rc(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof Rc?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:Ye.ARRAY_OVERHEAD+Ye.ELEMENT_SIZE*t.length;return Ye.STATE_OVERHEAD+Ye.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof Rc?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&Ye.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Ye.FLAG_MATCH),i|=s.needflags<<Ye.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=Ye.TABLE_OVERHEAD+Ye.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let z=i[t];if(z!==null)return z}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>Ye.FLAG_NEED_SHIFT,o=e.flag&Ye.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=W.EMPTY_END_LINE,l|=W.EMPTY_BEGIN_LINE),n===uo&&(c|=W.EMPTY_END_LINE|W.EMPTY_END_TEXT);let h=(e.flag&Ye.FLAG_LAST_WORD)!==0,f=n!==uo&&W.isWordRune(n);c|=f===h?W.EMPTY_NO_WORD_BOUNDARY:W.EMPTY_WORD_BOUNDARY;let p=e.nfaStates;(c&~o&a)!==0&&(p=this.closure(p,c).pcs);let C=[],g=!1,S=wf;for(let z=0;z<p.length;z++){let H=this.prog.getInst(p[z]);H.op===x.MATCH?(g||(g=!0,S=[]),S.push(H.arg)):n!==uo&&x.isRuneOp(H.op)&&H.matchRune(n)&&C.push(H.out)}S.length>1&&S.sort((z,H)=>z-H),s===V.UNANCHORED&&n!==uo&&C.push(this.prog.start);let O=l;g&&(O|=Ye.FLAG_MATCH),f&&(O|=Ye.FLAG_LAST_WORD);let U=this.makeState(C,O,S);return U===null?null:(i[t]=U,U)}start(e,t){let n=e.context(t),s;if((n&W.EMPTY_BEGIN_TEXT)!==0)s=W.EMPTY_BEGIN_TEXT|W.EMPTY_BEGIN_LINE;else if((n&W.EMPTY_BEGIN_LINE)!==0)s=W.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&W.isWordRune(a>>3);s=(n&W.EMPTY_WORD_BOUNDARY)!==0!==o?Ye.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,wf),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,wf),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<Ye.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===V.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let f=e.step(h),p=f>>3,C=f&7;if(C===0)break;let g=p<=Y.MAX_LATIN1?o[p]:this.runeClass(p),S=c&&s.next!==null?s.next[g]:null;if(S===null&&(S=this.stepOrReset(s,g,p,n,h,l),S===null))return null;if(s=S,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=C}return s=this.stepOrReset(s,this.numClasses,uo,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==V.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==V.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Ov=32,xv=500,Df=256,kv=262144,Fv=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Df),this.jobArg=new Uint8Array(Df),this.jobPos=new Int32Array(Df),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Ov-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==x.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case x.FAIL:break;case x.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case x.ALT_MATCH:{let f=r.prog.getInst(h.out);if(x.isRuneOp(f.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case x.RUNE:{let f=e.step(c);if(f===Et.EOF()||!h.matchRune(f>>3))break;c+=f&7,a=h.out;continue}case x.RUNE1:{let f=e.step(c);if(f===Et.EOF()||f>>3!==h.runes[0])break;c+=f&7,a=h.out;continue}case x.RUNE_ANY_NOT_NL:{let f=e.step(c);if(f===Et.EOF()||f>>3===10)break;c+=f&7,a=h.out;continue}case x.RUNE_ANY:{let f=e.step(c);if(f===Et.EOF())break;c+=f&7,a=h.out;continue}case x.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case x.EMPTY_WIDTH:{let f=e.context(c);if((h.arg&~f)!==0)break;a=h.out;continue}case x.NOP:a=h.out;continue;case x.MATCH:{if(s===V.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let f=this.matchcap[1];if((f===-1||i&&c>0&&c>f)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case x.LB_WRITE:case x.LB_CHECK:throw new Fc("Backtracker cannot evaluate Lookbehind instructions");default:throw new Fc("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Pc=[],Nc=class vy{static shouldBacktrack(e){return e.numInst()<=xv}static maxBitStateLen(e){return vy.shouldBacktrack(e)?Math.floor(kv/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===W.EMPTY_ALL||(s===V.ANCHOR_START||s===V.ANCHOR_BOTH)&&n!==0||(a&W.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=Pc.length>0?Pc.pop():new Fv,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&W.EMPTY_BEGIN_TEXT)!==0||s===V.ANCHOR_START||s===V.ANCHOR_BOTH)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let f=-1;for(;n<=c&&f!==0;n+=f){if(e.prefix.length>0){let C=t.index(e,n);if(C<0)break;n+=C}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let p=t.step(n);f=p===Et.EOF()?0:p&7}}if(!l)return Pc.push(o),null;let h=i===0?[]:W.toArray(o.matchcap.subarray(0,i));return Pc.push(o),h}},W_=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},Lv=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,f=-1,p=C=>{let g=C?r:e,S=C?a:o,O=C?t:n;return f>0&&g[S]<=c[f]?!1:(c.push(g[S],g[S+1]),C?a+=2:o+=2,f+=2,l.push(O),!0)};for(;a<s||o<i;)if(o>=i?h=p(!0):a>=s||e[o]<r[a]?h=p(!1):h=p(!0),!h)return null;return{merged:c,next:l}},Vv=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new x(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},Mv=r=>{let e=new Vv(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==x.ALT&&n.op!==x.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==x.ALT&&a.op!==x.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==x.ALT&&a.op!==x.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===x.ALT||o.op===x.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Gv=r=>{let e=new W_(r.inst.length),t=new W_(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=bf.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case x.ALT:case x.ALT_MATCH:{let f=s[h.out],p=s[h.arg];if(f&&p)return!1;if(p){let O=h.out;h.out=h.arg,h.arg=O;let U=f;f=p,p=U}f&&(s[l]=!0,h.op=x.ALT_MATCH);let C=n[h.out]||[],g=n[h.arg]||[];if(!a(C.length+g.length))return!1;let S=Lv(C,g,h.out,h.arg);if(!S)return!1;n[l]=new Int32Array(S.merged),h.next=new Uint32Array(S.next);break}case x.CAPTURE:case x.EMPTY_WIDTH:case x.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case x.MATCH:case x.FAIL:s[l]=h.op===x.MATCH;break;case x.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let f=[];if(h.runes.length===1&&(h.arg&V.FOLD_CASE)!==0){let p=h.runes[0];f.push(p,p);for(let C=Y.simpleFold(p);C!==p;C=Y.simpleFold(C))f.push(C,C);if(f.sort((C,g)=>C-g),!a(f.length))return!1}else{if(!a(h.runes.length))return!1;for(let p=0;p<h.runes.length;p++)f.push(h.runes[p])}n[l]=new Int32Array(f),h.next=new Uint32Array(Math.floor(f.length/2)+1).fill(h.out),h.op=x.RUNE;break}case x.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let f=[];if((h.arg&V.FOLD_CASE)!==0){let p=h.runes[0];f.push(p,p);for(let C=Y.simpleFold(p);C!==p;C=Y.simpleFold(C))f.push(C,C);f.sort((C,g)=>C-g)}else f.push(h.runes[0],h.runes[0]);if(!a(f.length))return!1;n[l]=new Int32Array(f),h.next=new Uint32Array(Math.floor(f.length/2)+1).fill(h.out),h.op=x.RUNE;break}case x.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,Y.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case x.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,Y.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],f=[0];for(;h.length>0;){let p=h.length-1,C=h[p],g=r.inst[C];if(f[p]===0){if(t.contains(C)){h.pop(),f.pop();continue}t.insert(C)}let S=0;switch(g.op){case x.ALT:case x.ALT_MATCH:S=2;break;case x.CAPTURE:case x.EMPTY_WIDTH:case x.NOP:S=1}if(f[p]<S){h.push(f[p]===0?g.out:g.arg),f[p]++,f.push(0);continue}if(h.pop(),f.pop(),!o(C))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},Uv=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case x.ALT:case x.ALT_MATCH:case x.RUNE:break;case x.CAPTURE:case x.EMPTY_WIDTH:case x.NOP:case x.MATCH:case x.FAIL:r.inst[t].next=null;break;case x.RUNE1:case x.RUNE_ANY:case x.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},bf=class vf{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=vf.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==x.EMPTY_WIDTH||(t.arg&W.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===x.ALT||e.inst[i].op===x.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case x.ALT:case x.ALT_MATCH:if(o===x.MATCH||e.inst[a.arg].op===x.MATCH)return null;break;case x.EMPTY_WIDTH:if(o===x.MATCH){if((a.arg&W.EMPTY_END_TEXT)===W.EMPTY_END_TEXT)continue;return null}break;default:if(o===x.MATCH&&n)return null}}let s=Mv(e);return s=Gv(s),s!==null&&Uv(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===x.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,f=l&7,p=Et.EOF(),C=-1,g=0;l!==Et.EOF()&&(p=t.step(n+f),p!==Et.EOF()&&(C=p>>3,g=p&7));let S=n===0?W.emptyOpContext(-1,h):t.context(n),O=a.start,U;for(;;){switch(U=a.inst[O],O=U.out,U.op){case x.MATCH:return s===V.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:W.toArray(o));case x.RUNE:if(!U.matchRune(h))return null;break;case x.RUNE1:if(h!==U.runes[0])return null;break;case x.RUNE_ANY:break;case x.RUNE_ANY_NOT_NL:if(h===10)return null;break;case x.ALT:case x.ALT_MATCH:O=vf.next(U,h);continue;case x.FAIL:return null;case x.NOP:continue;case x.EMPTY_WIDTH:if((U.arg&~S)!==0)return null;continue;case x.CAPTURE:U.arg<o.length&&(o[U.arg]=n);continue;default:throw new Fc("bad inst")}if(f===0)break;S=W.emptyOpContext(h,C),n+=f,h=C,f=g,h!==-1&&(p=t.step(n+f),p!==Et.EOF()?(C=p>>3,g=p&7):(C=-1,g=0))}return c?i===0?[]:W.toArray(o):null}},I=class ee{static Op=Dy(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ee.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===M.CODES["-"]?"\\":""}static fromRegexp(e){let t=new ee(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ee.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ee.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ee.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ee.Op.EMPTY_MATCH:e+="(?:)";break;case ee.Op.STAR:case ee.Op.PLUS:case ee.Op.QUEST:case ee.Op.REPEAT:{let t=this.subs[0];switch(t.op>ee.Op.CAPTURE||t.op===ee.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ee.Op.STAR:e+="*";break;case ee.Op.PLUS:e+="+";break;case ee.Op.QUEST:e+="?";break;case ee.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case ee.Op.CONCAT:for(let t of this.subs)t.op===ee.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ee.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case ee.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=W.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case ee.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ee.Op.ANY_CHAR:e+="(?s:.)";break;case ee.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ee.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ee.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ee.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ee.Op.BEGIN_TEXT:e+="\\A";break;case ee.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ee.Op.BEGIN_LINE:e+="^";break;case ee.Op.END_LINE:e+="$";break;case ee.Op.WORD_BOUNDARY:e+="\\b";break;case ee.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ee.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===Y.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=ee.quoteIfHyphen(n),e+=W.escapeRune(n),n!==s&&(e+="-",e+=ee.quoteIfHyphen(s),e+=W.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=ee.quoteIfHyphen(n),e+=W.escapeRune(n),n!==s&&(e+="-",e+=ee.quoteIfHyphen(s),e+=W.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===ee.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!ee.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<ee.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case ee.Op.ALTERNATE:case ee.Op.CONCAT:return e.subs.length;case ee.Op.STAR:case ee.Op.PLUS:case ee.Op.QUEST:case ee.Op.REPEAT:case ee.Op.CAPTURE:case ee.Op.PLB:case ee.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof ee)||e.op!==t.op)return!1;switch(e.op){case ee.Op.END_TEXT:if((e.flags&V.WAS_DOLLAR)!==(t.flags&V.WAS_DOLLAR))return!1;break;case ee.Op.LITERAL:case ee.Op.CHAR_CLASS:if((e.flags&V.FOLD_CASE)!==(t.flags&V.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case ee.Op.ALTERNATE:case ee.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case ee.Op.STAR:case ee.Op.PLUS:case ee.Op.QUEST:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY))return!1;break;case ee.Op.REPEAT:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case ee.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case ee.Op.PLB:case ee.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},Pf=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},Q_=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let S=0;for(let O=0;O<g.length;O++){let U=S*e+g[O],z=t.get(U);z===void 0&&(z=n.length,t.set(U,z),n.push(S),s.push(g[O]),i.push(i[S]+1),a.push(0)),S=z}a[S]=1}let o=n.length,c=new Int32Array(o-1);for(let g=1;g<o;g++)c[g-1]=g;c.sort((g,S)=>n[g]-n[S]||s[g]-s[S]);let l=new Int32Array(o+1);for(let g=1;g<o;g++)l[n[g]+1]++;for(let g=0;g<o;g++)l[g+1]+=l[g];let h=new Int32Array(o-1);for(let g=0;g<c.length;g++)h[g]=s[c[g]];this.childStart=l,this.childUnit=h,this.childNode=c;let f=new Int32Array(o);for(let g=0;g<o;g++)f[g]=g;f.sort((g,S)=>i[g]-i[S]);let p=new Int32Array(o),C=Uint8Array.from(a);for(let g=1;g<o;g++){let S=f[g],O=n[S];if(O!==0){let U=p[O],z=this.next(U,s[S]);for(;z<0&&U!==0;)U=p[U],z=this.next(U,s[S]);p[S]=z>=0?z:0}C[S]|=C[p[S]]}this.fail=p,this.match=C}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return!0;return!1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return!0;return!1}},he=class Bi{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Bi.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new Q_(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new Q_(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case Bi.Type.NONE:return!0;case Bi.Type.EXACT:return e.hasString(this,t);case Bi.Type.AND:for(let n=0;n<this.subs.length;n++)if(!this.subs[n].eval(e,t))return!1;return!0;case Bi.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let n=0;n<this.subs.length;n++)if(this.subs[n].eval(e,t))return!0;return!1;default:return!0}}},Hv=class fi{static build(e){return e?Pf.walk(e,fi.WALKER):new he(he.Type.NONE)}static WALKER={leaf:e=>fi.leaf(e),enter:e=>fi.enter(e),child:(e,t,n)=>fi.child(e,t,n),leave:(e,t)=>fi.leave(e,t)};static leaf(e){if(e.op!==I.Op.LITERAL)return new he(he.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new he(he.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(Y.isUnsearchable(e.runes[s]))return new he(he.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new he(he.Type.EXACT);return n.str=t,n.bytes=W.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{sub:null};case I.Op.REPEAT:return e.min>=1?{sub:null}:{result:new he(he.Type.NONE)};case I.Op.CONCAT:return{pf:new he(he.Type.AND),subs:[]};case I.Op.ALTERNATE:return{pf:new he(he.Type.OR),subs:[]};default:return{result:new he(he.Type.NONE)}}}static child(e,t,n){if(t.subs===void 0){t.sub=n;return}if(t.pf.type===he.Type.AND){if(n.type===he.Type.NONE)return;if(n.type===he.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===he.Type.NONE){t.result=new he(he.Type.NONE);return}if(n.type===he.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===void 0)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===he.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===he.Type.AND){let l=[],h=0;for(let f of i)h+f.cost>he.MAX_SCANS||(l.push(f),h+=f.cost);return l.length===0?new he(he.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new he(he.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==he.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>he.MAX_AC_UNITS?new he(he.Type.NONE):(n.allExact=!0,n.cost=1,n):o>he.MAX_SCANS?new he(he.Type.NONE):(n.cost=o,n)}},jt=class{constructor(r=0,e=0){this.head=r,this.tail=e}},qv=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new x(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case x.ALT:case x.ALT_MATCH:e.push(n.out,n.arg);break;case x.MATCH:case x.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===x.NOP||e.op===x.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!x.isRuneOp(e.op)||e.runes.length!==1)return[e.op===x.MATCH,r];for(;x.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!Y.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===x.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case x.EMPTY_WIDTH:r|=t.arg;break;case x.FAIL:return-1;case x.CAPTURE:case x.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new jt(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},ge=class{constructor(r,e){this.sign=r,this.cls=e}},$_=[48,57],Y_=[9,10,12,13,32,32],X_=[48,57,65,90,95,95,97,122],Z_=new Map([["\\d",new ge(1,$_)],["\\D",new ge(-1,$_)],["\\s",new ge(1,Y_)],["\\S",new ge(-1,Y_)],["\\w",new ge(1,X_)],["\\W",new ge(-1,X_)]]),ey=[48,57,65,90,97,122],ty=[65,90,97,122],ny=[0,127],ry=[9,9,32,32],sy=[0,31,127,127],iy=[48,57],ay=[33,126],oy=[97,122],uy=[32,126],cy=[33,47,58,64,91,96,123,126],ly=[9,13,32,32],hy=[65,90],By=[48,57,65,90,95,95,97,122],fy=[48,57,65,70,97,102],dy=new Map([["[:alnum:]",new ge(1,ey)],["[:^alnum:]",new ge(-1,ey)],["[:alpha:]",new ge(1,ty)],["[:^alpha:]",new ge(-1,ty)],["[:ascii:]",new ge(1,ny)],["[:^ascii:]",new ge(-1,ny)],["[:blank:]",new ge(1,ry)],["[:^blank:]",new ge(-1,ry)],["[:cntrl:]",new ge(1,sy)],["[:^cntrl:]",new ge(-1,sy)],["[:digit:]",new ge(1,iy)],["[:^digit:]",new ge(-1,iy)],["[:graph:]",new ge(1,ay)],["[:^graph:]",new ge(-1,ay)],["[:lower:]",new ge(1,oy)],["[:^lower:]",new ge(-1,oy)],["[:print:]",new ge(1,uy)],["[:^print:]",new ge(-1,uy)],["[:punct:]",new ge(1,cy)],["[:^punct:]",new ge(-1,cy)],["[:space:]",new ge(1,ly)],["[:^space:]",new ge(-1,ly)],["[:upper:]",new ge(1,hy)],["[:^upper:]",new ge(-1,hy)],["[:word:]",new ge(1,By)],["[:^word:]",new ge(-1,By)],["[:xdigit:]",new ge(1,fy)],["[:^xdigit:]",new ge(-1,fy)]]),is=class xc{static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=W.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;xc.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=Y.MIN_FOLD&&t>=Y.MAX_FOLD)return this.appendRange(e,t);if(t<Y.MIN_FOLD||e>Y.MAX_FOLD)return this.appendRange(e,t);e<Y.MIN_FOLD&&(this.appendRange(e,Y.MIN_FOLD-1),e=Y.MIN_FOLD),t>Y.MAX_FOLD&&(this.appendRange(Y.MAX_FOLD+1,t),t=Y.MAX_FOLD);for(let n=e;n<=t;n++){this.appendRange(n,n);for(let s=Y.simpleFold(n);s!==n;s=Y.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=Y.MAX_RUNE&&this.appendRange(t,Y.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=Y.MAX_RUNE&&this.appendRange(t,Y.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=Y.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=Y.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new xc().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return xc.charClassToString(this.r,this.len)}},jv=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=W.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Lc=class Z{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new E(new Uint32Array([0,Y.MAX_RUNE,1]));static ASCII_TABLE=new E(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new E(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:Z.ANY_TABLE,fold:Z.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Z.ASCII_TABLE,fold:Z.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Ot.CATEGORIES.get("Cn"),fold:Ot.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Ot.CATEGORIES.get("LC"),fold:Ot.FOLD_CATEGORIES.get("LC"),sign:1}:Ot.CATEGORIES.has(e)?{tab:Ot.CATEGORIES.get(e),fold:Ot.FOLD_CATEGORIES.get(e),sign:1}:Ot.SCRIPTS.has(e)?{tab:Ot.SCRIPTS.get(e),fold:Ot.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<Y.MIN_FOLD||e>Y.MAX_FOLD)return e;let t=e,n=e;for(e=Y.simpleFold(e);e!==n;e=Y.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new I(I.Op.LITERAL);return n.flags=t,n.runes=W.stringToRunes(e),n}static parse(e,t){return new Z(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=Z.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=Z.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Ce(Z.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&Y.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==M.CODES._&&!W.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=M.CODES[0]&&e.peek()<=M.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===M.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==M.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:Z.matchRune(t,M.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{let n=new is(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new is().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Ce(Z.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case M.CODES[1]:case M.CODES[2]:case M.CODES[3]:case M.CODES[4]:case M.CODES[5]:case M.CODES[6]:case M.CODES[7]:if(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7])break;case M.CODES[0]:{let s=n-M.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7]);i++)s=s*8+e.peek()-M.CODES[0],e.skip(1);return s}case M.CODES.x:{if(!e.more())break;if(n=e.pop(),n===M.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===M.CODES["}"])break;let c=W.unhex(n);if(c<0||(o=o*16+c,o>Y.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=W.unhex(n);if(!e.more())break;n=e.pop();let i=W.unhex(n);if(s<0||i<0)break;return s*16+i}case M.CODES.a:return M.CODES["\x07"];case M.CODES.f:return M.CODES["\f"];case M.CODES.n:return M.CODES[`
`];case M.CODES.r:return M.CODES["\r"];case M.CODES.t:return M.CODES["	"];case M.CODES.v:return M.CODES["\v"];default:if(n<=Y.MAX_ASCII&&!W.isalnum(n))return n}throw new Ce(Z.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ce(Z.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?Z.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===I.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Z.MAX_RUNES)throw new Ce(Z.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>Z.MAX_SIZE)throw new Ce(Z.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(Z.MAX_SIZE/this.repeats)?this.repeats=Z.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(Z.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,Z.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case I.Op.LITERAL:n=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:n=4+t.get(e.subs[0]);break;case I.Op.CAPTURE:case I.Op.STAR:n=2+t.get(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:n=1+t.get(e.subs[0]);break;case I.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case I.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case I.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>Z.MAX_HEIGHT)throw new Ce(Z.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<Z.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~V.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~V.FOLD_CASE}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&Y.simpleFold(e.runes[0])===e.runes[2]&&Y.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&Y.simpleFold(e.runes[0])===e.runes[1]&&Y.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(I.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=Z.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=Z.MAX_GROUP_DEPTH)throw new Ce(Z.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(I.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=V.NON_GREEDY),a!==-1))throw new Ce(Z.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new Ce(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(I.isPseudoOp(l.op))throw new Ce(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===I.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new Ce(Z.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===I.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.repush(this.collapse(e,I.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.repush(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&(e.runes=new is(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Y.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===Y.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===I.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===I.Op.CONCAT&&this.size!==null,s=t===I.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let f of e)o+=f.op===t?f.subs.length:1;let c=new Array(o).fill(null),l=0;for(let f of e)if(f.op===t){f.subs.length>0&&(n&&(i+=this.calcSize(f)),s&&(a=Math.max(a,this.calcHeight(f)-1)));for(let p=0;p<f.subs.length;p++)c[l++]=f.subs[p];this.reuse(f)}else n&&(i+=this.calcSize(f)),s&&(a=Math.max(a,this.calcHeight(f))),c[l++]=f;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=Z.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=Z.MAX_HEIGHT)throw new Ce(Z.ERR_NESTING_DEPTH);let l=this.hoist(s,I.Op.ALTERNATE);n=Z.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=Z.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(I.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===I.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===I.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&V.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(I.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=Z.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(Z.isCharClass(e.first)||e.first.op===I.Op.REPEAT&&e.first.min===e.first.max&&Z.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&Z.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)Z.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===I.Op.EMPTY_MATCH&&e[s+1].op===I.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===I.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===I.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return Z.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new jv(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case M.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&V.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case M.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case M.CODES[")"]:this.parseRightParen(),s.skip(1);break;case M.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case M.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case M.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case M.CODES["["]:this.parseClass(s);break;case M.CODES["*"]:case M.CODES["+"]:case M.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case M.CODES["*"]:a=I.Op.STAR;break;case M.CODES["+"]:a=I.Op.PLUS;break;case M.CODES["?"]:a=I.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case M.CODES["{"]:{let a=s.pos(),o=Z.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&Y.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,n,i,s,e);break}case M.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&V.PERL_X)!==0&&s.more())switch(s.pop()){case M.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case M.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case M.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case M.CODES.C:throw new Ce(Z.ERR_INVALID_ESCAPE,"\\C");case M.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let f=0;for(;f<l.length;){let p=l.codePointAt(f);this.literal(p),f+=W.charCount(p)}break e}case M.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(I.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new is;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new is;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(Z.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ce(Z.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Ce(Z.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!Z.isValidCaptureName(l))throw new Ce(Z.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new Ce(Z.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case M.CODES.i:s|=V.FOLD_CASE,a=!0;break;case M.CODES.m:s&=~V.ONE_LINE,a=!0;break;case M.CODES.s:s|=V.DOT_NL,a=!0;break;case M.CODES.U:s|=V.NON_GREEDY,a=!0;break;case M.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case M.CODES[":"]:case M.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===M.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Ce(Z.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&Z.isCharClass(this.stack[e-1])&&Z.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return Z.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ce(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new Ce(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(Z.hasCapture(e))throw new Ce(Z.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==M.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=Z_.has(s)?Z_.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let n=e.rest(),s=n.indexOf(":]");if(s<0)return!1;let i=n.substring(0,s+2);e.skipString(i);let a=dy.has(i)?dy.get(i):null;if(a===null)throw new Ce(Z.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===M.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Ce(Z.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==M.CODES["{"])a=W.runeToString(i);else{let h=e.rest(),f=h.indexOf("}");if(f<0)throw e.rewindTo(n),new Ce(Z.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,f),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===M.CODES["^"]&&(s=0-s,a=a.substring(1));let o=Z.unicodeTable(a);if(o===null)throw new Ce(Z.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&V.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new is().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(I.Op.CHAR_CLASS);n.flags=this.flags;let s=new is,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&s.appendRange(M.CODES[`
`],M.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==M.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Ce(Z.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=Z.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=Z.parseClassChar(e,t),l<c)throw new Ce(Z.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&V.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Kv=new Int32Array([0,M.CODES[`
`]-1,M.CODES[`
`]+1,Y.MAX_RUNE]),py=new Int32Array([0,Y.MAX_RUNE]),Oc=class{constructor(r=0,e=new jt,t=!1){this.i=r,this.out=e,this.nullable=t}},Sy=class lo{static FIXED_INSTS=2;static compileRegexp(e){let t=new lo,n=t.compile(e);return t.prog.patch(n.out,t.newInst(x.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new lo;if(e.length===0)return t.prog.start=t.newInst(x.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(x.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(x.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new qv,this.maxInst=Lc.MAX_SIZE+lo.FIXED_INSTS,this.newInst(x.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new co(`${Lc.ERR_LARGE}: the program needs more than ${this.maxInst-lo.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Oc(this.prog.numInst()-1,new jt,!0)}nop(){let e=this.newInst(x.NOP);return e.out=new jt(e.i<<1,e.i<<1),e}fail(){return new Oc}cap(e){let t=this.newInst(x.CAPTURE);return t.out=new jt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Oc(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(x.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(x.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new jt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new jt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(x.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new jt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new jt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Oc(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(x.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new jt(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(x.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=V.FOLD_CASE,(e.length!==1||Y.simpleFold(e[0])===e[0])&&(t&=~V.FOLD_CASE),s.arg=t,n.out=new jt(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=x.RUNE1:e.length===2&&e[0]===0&&e[1]===Y.MAX_RUNE?s.op=x.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===M.CODES[`
`]-1&&e[2]===M.CODES[`
`]+1&&e[3]===Y.MAX_RUNE&&(s.op=x.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(x.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(py,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(x.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new jt(c.i<<1,c.i<<1),c}compile(e){return Pf.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(Kv,0);case I.Op.ANY_CHAR:return this.rune(py,0);case I.Op.BEGIN_LINE:return this.empty(W.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(W.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(W.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(W.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(W.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(W.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new co("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{f:null};default:throw new co("regexp: unhandled case in compile")}}child(e,t,n){e.op===I.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===I.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case I.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new co("regexp: unhandled case in compile")}}},Ry=class lt{static simplify(e){return e===null?null:Pf.walk(e,lt.WALKER)}static WALKER={leaf:e=>lt.leaf(e),enter:e=>lt.enter(e),child:(e,t,n,s)=>lt.child(e,t,n,s),leave:(e,t)=>lt.leave(e,t)};static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Y.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===Y.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===void 0){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(n.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(n.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===I.Op.NO_MATCH){t.changed=!0;return}if(n.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(n.length===1)return n[0];let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return lt.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return lt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return lt.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return lt.simplify1(I.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(lt.simplify1(I.Op.PLUS,e.flags,t,null)),lt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=lt.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=lt.simplify1(I.Op.QUEST,e.flags,lt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?lt.concat(n):new I(I.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new I(I.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===I.Op.EMPTY_MATCH)return n;if(n.op===I.Op.NO_MATCH)return e===I.Op.PLUS?n:new I(I.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===s.subs[0])return s;let i=new I(e);return i.flags=t,i.subs=[n],i}},Jv=class os{static initTest(e){let t=os.compile(e),n=new os(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return os.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return os.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let s=Lc.parse(e,t),i=s.maxCap(),a=s.namedGroups;s=Ry.simplify(s);let o=Hv.build(s),c=Sy.compileRegexp(s),l=new os(e,c,i,n);l.prefilter=o.type===he.Type.NONE?null:o;let[h,f]=c.prefix();return l.prefixComplete=h,l.prefix=f,l.prefixUTF8=W.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return os.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=bf.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Rf(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===V.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new Pv(this.prog):null}executeEngine(e,t,n,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===V.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return bf.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=Nc.maxBitStateLen(this.prog)?Nc.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let a=this.dfa.match(e,t,n);if(a!==null)return a?[]:null;if(e.endPos()<=Nc.maxBitStateLen(this.prog))return Nc.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Ay.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof ls||(W.isByteArray(e)?e=cs.utf8(e):e=cs.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}matchMachineInput(e,t,n,s,i,a=null){if(t>n)return[!1,null];let o=e.isUTF16Encoding()?Ie.fromUTF16(e.asCharSequence(),0,n):Ie.fromUTF8(e.asBytes(),0,n),c=this.executeEngine(o,t,s,2*i,a);return c===null?[!1,null]:[!0,c]}matchUTF8(e){return this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=Ie.fromUTF16(e),c=this.createLookbehindState(),l=0;for(;i<=e.length;){let h=this.executeEngine(o,i,V.UNANCHORED,2,c);if(h===null||h.length===0)break;a+=e.substring(s,h[0]),(h[1]>s||h[0]===0)&&(a+=t(e.substring(h[0],h[1])),l++),s=h[1];let f=o.step(i)&7;if(i+f>h[1]?i+=f:i+1>h[1]?i++:i=h[1],l>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState();for(;o<t&&a<=i;){let h=this.executeEngine(e,a,V.UNANCHORED,this.prog.numCap,l);if(h===null||h.length===0)break;let f=!0;if(h[1]===a){h[0]===c&&(f=!1);let p=e.step(a);p<0?a=i+1:a+=p&7}else a=h[1];c=h[1],f&&(s.push(n(this.pad(h))),o++)}return s}findUTF8(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Ie.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Ie.fromUTF16(e),t);return n.length===0?null:n}},IO=class us{static UNANCHORED=V.UNANCHORED;static ANCHOR_START=V.ANCHOR_START;static ANCHOR_BOTH=V.ANCHOR_BOTH;constructor(e=us.UNANCHORED,t=0,n=8388608){if(![us.UNANCHORED,us.ANCHOR_START,us.ANCHOR_BOTH].includes(e))throw new yy("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");W.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=V.PERL;(t&st.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&st.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new co("Cannot add patterns after compile");W.checkPattern(e);let t=e;(this.jsFlags&st.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&st.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&st.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Lc.parse(t,this.re2Flags);return this.regexps.push(Ry.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Sy.compileSet(this.regexps),this.dfa=new Rf(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=W.isByteArray(e)?Ie.fromUTF8(e):Ie.fromUTF16(e),n=V.UNANCHORED;this.anchor===us.ANCHOR_START?n=V.ANCHOR_START:this.anchor===us.ANCHOR_BOTH&&(n=V.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Ay.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},Py=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],zv=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=Y.MAX_RUNE&&e.push([t,Y.MAX_RUNE]),e},kc=r=>`\\x{${r.toString(16).toUpperCase()}}`,Ny=r=>r.map(([e,t])=>e===t?kc(e):`${kc(e)}-${kc(t)}`).join(""),gy=Ny(Py),Wv=Ny(zv(Py)),Qv="[^\\n\\r\\x{2028}\\x{2029}]",$v="unsupported named backreference",my="unsupported class set syntax of the v flag",Yv=class Vn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Vn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,f=[],p=!1,C=null,g=0;for(;g<c;){let O=e[g];if(O==="\\"){if(g+1<c)switch(O=e[g+1],O){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<c){let H=e[g+2].charCodeAt(0);if(H>=65&&H<=90||H>=97&&H<=122){let J=H%32;a+="\\x",a+=(J>>4).toString(16).toUpperCase(),a+=(J&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<c)if(e[g+2]==="{"){let H=g+3,J=!1,ce=!1;for(;H<c;){let oe=e[H];if(oe==="}"){ce=!0;break}if(!Vn.isHexadecimal(oe))break;J=!0,H++}if(ce&&J){a+="\\x",g+=2,o=!0;continue}}else{let H=Vn.unicodeEscapeAt(e,g);if(H>=0){let J=H>=55296&&H<=56319?Vn.unicodeEscapeAt(e,g+6):-1;J>=56320&&J<=57343?(a+=kc((H-55296<<10)+(J-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let H=!1;if(g+2<c&&e[g+2]==="{"){let J=g+3,ce=!1,oe=!1;for(;J<c;){let T=e[J];if(T==="}"){oe=!0;break}if(!Vn.isHexadecimal(T))break;ce=!0,J++}oe&&ce&&(H=!0)}else g+3<c&&Vn.isHexadecimal(e[g+2])&&Vn.isHexadecimal(e[g+3])&&(H=!0);H?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{l?(a+=O==="s"?gy:Wv,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(O==="s"?"[":"[^")+gy+"]",g+=2),o=!0;continue}case"k":if(!l&&C===null){let H=e[g+2]==="<"?e.indexOf(">",g+3):-1;C=H<0?"\\k":e.substring(g,H+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+O,g+=2;continue;default:{if(O==="q"&&l&&i)throw new Ce(my,e.substring(h));let H=e.codePointAt(g+1);if(H>=48&&H<=57||H>=65&&H<=90||H>=97&&H<=122){let J=W.charCount(H);a+=e.substring(g+1,g+1+J),g+=J+1,o=!0}else{a+="\\";let J=W.charCount(H);a+=e.substring(g+1,g+1+J),g+=J+1}continue}}}else if(O==="/"){a+="\\/",g+=1,o=!0;continue}else if(O==="."&&!l&&n&&!s){a+=Qv,g+=1,o=!0;continue}else{if(l&&i&&(O==="["||(O==="-"||O==="&")&&e[g+1]===O))throw new Ce(my,e.substring(h));if(l&&O==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(O==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}l||(h=g),l=!0}else if(O==="]")l=!1;else if(!l&&O==="("){if(f.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<c&&!"=!>)".includes(e[g+3])){p=!0,a+="(?P<",g+=3,o=!0;continue}s=Vn.dotAllInGroup(e,g+2,s)}}else!l&&O===")"&&f.length>0&&(s=f.pop())}let U=e.codePointAt(g),z=W.charCount(U);a+=e.substring(g,g+z),g+=z}if(p&&C!==null)throw new Ce($v,C);let S=o?a:e;return t.length>0?`(?${t})${S}`:S}},Cy=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Vc=class gn{static CASE_INSENSITIVE=st.CASE_INSENSITIVE;static DOTALL=st.DOTALL;static MULTILINE=st.MULTILINE;static DISABLE_UNICODE_GROUPS=st.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=st.LONGEST_MATCH;static LOOKBEHINDS=st.LOOKBEHINDS;static quote(e){return W.quoteMeta(e)}static quoteReplacement(e,t=!1){return j_.quoteReplacement(e,t)}static translateRegExp(e){return Yv.translate(e)}static compile(e,t=0){W.checkPattern(e),W.checkFlags(t);let n=e;(t&gn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&gn.DOTALL)!==0&&(n=`(?s)${n}`),(t&gn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=V.PERL;(t&gn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&gn.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND);let i=new gn(e,t);return i.re2Input=Jv.compileImpl(n,s,(t&gn.LONGEST_MATCH)!==0),i}static matches(e,t){return gn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new gn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return W.isByteArray(e)&&(e=cs.utf8(e)),new j_(this,e)}test(e){return W.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=W.isByteArray(e)?Ie.fromUTF8(e):Ie.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Cy(t,e):null}split(e,t=0){let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Cy(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */var ha="13.5.0";function Hw(r){ha=r}/**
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
 */var Rs=new ir("@firebase/firestore");function yi(){return Rs.logLevel}function G(r,...e){if(Rs.logLevel<=fe.DEBUG){let t=e.map(Qg);Rs.debug(`Firestore (${ha}): ${r}`,...t)}}function Fe(r,...e){if(Rs.logLevel<=fe.ERROR){let t=e.map(Qg);Rs.error(`Firestore (${ha}): ${r}`,...t)}}function Wt(r,...e){if(Rs.logLevel<=fe.WARN){let t=e.map(Qg);Rs.warn(`Firestore (${ha}): ${r}`,...t)}}function Qg(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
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
 */function X(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,qw(r,n,t)}function qw(r,e,t){let n=`FIRESTORE (${ha}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Fe(n),new Error(n)}function j(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||qw(e,s,n)}function te(r,e){return r}/**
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
 */function Xv(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */var Pi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Xv(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function ae(r,e){return r<e?-1:r>e?1:0}function Po(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return Nf(s)===Nf(i)?ae(s,i):Nf(s)?1:-1}return ae(r.length,e.length)}var Zv=55296,eS=57343;function Nf(r){let e=r.charCodeAt(0);return e>=Zv&&e<=eS}function Ni(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function jw(r){return r+"\0"}/**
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
 */var be=class r{constructor(e,t){this.comparator=e,this.root=t||Dn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Dn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Dn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ai(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ai(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ai(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ai(this.root,e,this.comparator,!0)}},Ai=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Dn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw X(43730,{key:this.key,value:this.value});if(this.right.isRed())throw X(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw X(27949);return e+(this.isRed()?0:1)}};Dn.EMPTY=null,Dn.RED=!0,Dn.BLACK=!1;Dn.EMPTY=new class{constructor(){this.size=0}get key(){throw X(57766)}get value(){throw X(16141)}get color(){throw X(16727)}get left(){throw X(29726)}get right(){throw X(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Dn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var _e=class r{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new tl(this.data.getIterator())}getIteratorFrom(e){return new tl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},tl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function di(r){return r.hasNext()?r.getNext():void 0}/**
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
 */var L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},q=class extends Tt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var Cn="__name__",nl=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&X(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&X(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ae(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):Po(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Fn.fromString(e.substring(4,e.length-2))}},pe=class r extends nl{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new q(L.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},tS=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ge=class wi extends nl{construct(e,t,n){return new wi(e,t,n)}static isValidIdentifier(e){return tS.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),wi.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Cn}static keyField(){return new wi([Cn])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new q(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new q(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new q(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new q(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new wi(t)}static emptyPath(){return new wi([])}};/**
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
 */var Ft=class r{constructor(e){this.fields=e,e.sort(Ge.comparator)}static empty(){return new r([])}unionWith(e){let t=new _e(Ge.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ni(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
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
 */function Ps(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Fr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function Kw(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function Jw(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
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
 */var $=class r{constructor(e){this.path=e}static fromPath(e){return new r(pe.fromString(e))}static fromName(e){return new r(pe.fromString(e).popFirst(5))}static empty(){return new r(pe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&pe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return pe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new pe(e.slice()))}};/**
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
 */function zw(r,e,t){if(!t)throw new q(L.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Ww(r,e,t,n){if(e===!0&&n===!0)throw new q(L.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Oy(r){if(!$.isDocumentKey(r))throw new q(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function xy(r){if($.isDocumentKey(r))throw new q(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Bu(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function ph(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":X(12329,{type:typeof r})}function cn(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new q(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=ph(r);throw new q(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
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
 */function Le(r,e){let t={typeString:r};return e&&(t.value=e),t}function fu(r,e){if(!Bu(r))throw new q(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new q(L.INVALID_ARGUMENT,t);return!0}/**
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
 */var ky=-62135596800,Fy=1e6,Te=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Fy);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new q(L.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<ky)throw new q(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Fy}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new q(L.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(fu(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-ky;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Te._jsonSchemaVersion="firestore/timestamp/1.0",Te._jsonSchema={type:Le("string",Te._jsonSchemaVersion),seconds:Le("number"),nanoseconds:Le("number")};/**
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
 */var rl=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var we=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new rl("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};we.EMPTY_BYTE_STRING=new we("");var nS=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jn(r){if(j(!!r,39018),typeof r=="string"){let e=0,t=nS.exec(r);if(j(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ae(r.seconds),nanos:Ae(r.nanos)}}function Ae(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function an(r){return typeof r=="string"?we.fromBase64String(r):we.fromUint8Array(r)}/**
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
 */var Qw="server_timestamp",$w="__type__",Yw="__previous_value__",Xw="__local_write_time__";function gh(r){return(r?.mapValue?.fields||{})[$w]?.stringValue===Qw}function du(r){let e=r.mapValue.fields[Yw];return gh(e)?du(e):e}function Oi(r){let e=Jn(r.mapValue.fields[Xw].timestampValue);return new Te(e.seconds,e.nanos)}/**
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
 */var Hf=class{constructor(e,t,n,s,i,a,o,c,l,h,f,p,C){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=f,this._customHeaders=p,this.grpcFlowControlWindow=C}},sl="(default)",Cr=class r{constructor(e,t){this.projectId=e,this.database=t||sl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===sl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function Zw(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new q(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Cr(r.options.projectId,e)}/**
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
 */var ke=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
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
 */var Xe,bi,qf,Jc,zc,Eo;ke.C=59,ke.p=646456993,ke.m=-646457032,ke.M=0xccccccccccccd00,ke.oe=0x8000000000000000n,ke.H=2147483648,ke.te=0x00000000ffffffffn,ke._e=0xffffffff00000000n,ke.N=Math.log(10)/Math.log(2),ke.B=1/Math.log(2),ke.q=2147483647,ke.S=0xffffffffn,ke.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],ke.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var ye=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-ke.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===We(r,Xe,"f",bi)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===We(r,Xe,"f",bi)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+We(r,Xe,"m",qf).call(r,this.u)+We(r,Xe,"m",qf).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=ke.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,We(r,Xe,"m",Eo).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;We(r,Xe,"m",Jc).call(r,e,n);)t[s++]=We(r,Xe,"m",zc).call(r,e,n++);if(e[n]==="."){let c=++n;for(;We(r,Xe,"m",Jc).call(r,e,n);)t[s++]=We(r,Xe,"m",zc).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;We(r,Xe,"m",Jc).call(r,e,n);)if(c=10*c+We(r,Xe,"m",zc).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=ke.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};Xe=ye,qf=function(e){return e.toString(16).padStart(16,"0")},Jc=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},zc=function(e,t){return e.codePointAt(t)-48},Eo=function(e){return e+ke.q},bi={value:Number(ke.S)},ye.he=new ye(!1,0,0n,0n),ye.Te=new ye(!0,0,0n,0n),ye.NaN=new ye(!1,We(ye,Xe,"f",bi),1n<<63n,0n),ye.le=new ye(!0,We(ye,Xe,"f",bi),0n,0n),ye.Ee=new ye(!1,We(ye,Xe,"f",bi),0n,0n),new ye(!0,We(ye,Xe,"m",Eo).call(ye,63),0n,0n),new ye(!1,We(ye,Xe,"m",Eo).call(ye,0),0n,0n),new ye(!0,We(ye,Xe,"m",Eo).call(ye,0),0n,0n);/**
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
 */var ws=-1;function mh(r){return r==null}function xi(r){return r===0&&1/r==-1/0}function eD(r){return typeof r=="number"&&Number.isInteger(r)&&!xi(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function tD(r){return typeof r=="string"}/**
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
 */var Ch="__type__",Eh="__vector__",Ns="value",rS="server_timestamp",$g="__min__",pu="__max__",En="__regex__",ki="pattern",Fi="options",Os="__oid__",Lr="__int__",zn="__decimal128__",Un="__request_timestamp__",No="seconds",Oo="increment",Li="__binary__",Wn={nullValue:"NULL_VALUE"},Cs={mapValue:{fields:{__type__:{stringValue:pu}}}},nD={mapValue:{fields:{[Ch]:{stringValue:Eh},[Ns]:{arrayValue:{}}}}},Yg={mapValue:{fields:{[$g]:{nullValue:"NULL_VALUE"}}}},Xg={mapValue:{fields:{[pu]:{nullValue:"NULL_VALUE"}}}},rD={mapValue:{fields:{[Os]:{stringValue:""}}}},sD={mapValue:{fields:{[Un]:{mapValue:{fields:{[No]:{integerValue:0},[Oo]:{integerValue:0}}}}}}},iD={mapValue:{fields:{[En]:{mapValue:{fields:{[ki]:{stringValue:""},[Fi]:{stringValue:""}}}}}}},re,Kt;(Kt=re||(re={})).Pe="regexValue",Kt.Ie="bsonObjectIdValue",Kt.Re="int32Value",Kt.Ae="decimal128Value",Kt.Ve="bsonTimestampValue",Kt.de="bsonBinaryValue",Kt.fe="minKeyValue",Kt.me="maxKeyValue",Kt.pe="maxValue",Kt.ge="vectorValue",Kt.ye="serverTimestampValue",Kt.we="regularMapValue";var Ly={[Eh]:re.ge,[pu]:re.pe,[rS]:re.ye},aD={[En]:re.Pe,[Os]:re.Ie,[Lr]:re.Re,[zn]:re.Ae,[Un]:re.Ve,[Li]:re.de,[$g]:re.fe,[pu]:re.me},sS=new Set(Object.values(aD)),St={booleanValue:!0},tt={booleanValue:!1};function Ue(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return X(28295,{value:r});switch(gu(r)){case re.ye:return 6;case re.pe:return 9007199254740991;case re.ge:return 14;case re.Pe:return 12;case re.Ie:return 10;case re.Re:case re.Ae:return 3;case re.Ve:return 5;case re.de:return 8;case re.fe:return 1;case re.me:return 16;default:return 15}}function Qt(r,e,t){if(r===e)return!0;let n=Ue(r);if(n!==Ue(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return Oi(r).isEqual(Oi(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=Jn(i.timestampValue),c=Jn(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return lD(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Ae(i.geoPointValue.latitude)===Ae(a.geoPointValue.latitude)&&Ae(i.geoPointValue.longitude)===Ae(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if($t(i)&&$t(a))return uD(i,a)===0;if("integerValue"in i&&"integerValue"in a||Er(i)&&Er(a))return ko(i)===ko(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Ae(i.doubleValue),l=Ae(a.doubleValue);else{if(!o?.be)return!1;c=Ae(i.integerValue??i.doubleValue),l=Ae(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||xi(c)===xi(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return Ni(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Qt(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(Ps(c)!==Ps(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!Qt(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return cD(r,e)===0;case 12:return hD(r,e)===0;case 10:return BD(r,e)===0;default:return X(52216,{left:r})}}function xo(r,e){return(r.values||[]).find(t=>Qt(t,e))!==void 0}function dt(r,e){if(r===e)return 0;let t=Ue(r),n=Ue(e);if(t!==n)return ae(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ae(r.booleanValue,e.booleanValue);case 3:return Fo(r,e);case 4:return My(r.timestampValue,e.timestampValue);case 6:return My(Oi(r),Oi(e));case 7:return Po(r.stringValue,e.stringValue);case 8:return lD(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=ae(o[l],c[l]);if(h!==0)return h}return ae(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=ae(Ae(i.latitude),Ae(a.latitude));return o!==0?o:ae(Ae(i.longitude),Ae(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Gy(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[Ns]?.arrayValue,h=c[Ns]?.arrayValue,f=ae(l?.values?.length||0,h?.values?.length||0);return f!==0?f:Gy(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Cs.mapValue&&a===Cs.mapValue)return 0;if(i===Cs.mapValue)return 1;if(a===Cs.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){let p=Po(c[f],h[f]);if(p!==0)return p;let C=dt(o[c[f]],l[h[f]]);if(C!==0)return C}return ae(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return cD(r,e);case 12:return hD(r,e);case 10:return BD(r,e);default:throw X(23264,{ve:t})}}function ko(r){let e;return e=Er(r)?r.mapValue.fields[Lr].integerValue:r.integerValue||r.doubleValue,Ae(e)}function oD(r){return r.mapValue.fields[zn].stringValue}function Fo(r,e){if($t(r)||$t(e))return uD(r,e);let t=ko(r),n=ko(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ae(t,n)}function uD(r,e){let t=Vy(r),n=Vy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Vy(r){return $t(r)?ye.fromString(oD(r)):ye.fromNumber(ko(r))}function My(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ae(r,e);let t=Jn(r),n=Jn(e),s=ae(t.seconds,n.seconds);return s!==0?s:ae(t.nanos,n.nanos)}function Gy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=dt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ae(t.length,n.length)}function cD(r,e){let t=r.mapValue.fields?.[Un].mapValue?.fields?.[No],n=e.mapValue.fields?.[Un].mapValue?.fields?.[No],s=r.mapValue.fields?.[Un].mapValue?.fields?.[Oo],i=e.mapValue.fields?.[Un].mapValue?.fields?.[Oo],a=Fo(t,n);return a!==0?a:Fo(s,i)}function Uy(r){if("bytesValue"in r)return{subtype:0,bytes:an(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Li],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=an(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:we.fromUint8Array(a)}}function lD(r,e){let t=Uy(r),n=Uy(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function hD(r,e){let t=r.mapValue.fields,n=t?.[En]?.mapValue?.fields?.[ki]?.stringValue??"",s=t?.[En]?.mapValue?.fields?.[Fi]?.stringValue??"",i=e.mapValue.fields,a=i?.[En]?.mapValue?.fields?.[ki]?.stringValue??"",o=i?.[En]?.mapValue?.fields?.[Fi]?.stringValue??"",c=Po(n,a);return c!==0?c:ae(s,o)}function BD(r,e){return Po(r.mapValue.fields?.[Os]?.stringValue??"",e.mapValue.fields?.[Os]?.stringValue??"")}function Vi(r){return jf(r)}function jf(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=Jn(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return an(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return $.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=jf(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${jf(t.fields[a])}`;return s+"}"})(r.mapValue):X(61005,{value:r})}function il(r){switch(Ue(r)){case 0:case 2:return 4;case 3:return $t(r)?16:8;case 4:case 11:return 16;case 6:let e=du(r);return e?16+il(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?an(r.bytesValue).approximateByteSize():Hy(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+il(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Hy(r.mapValue);default:throw X(13486,{value:r})}}function Hy(r){let e=0;return Fr(r.fields,(t,n)=>{e+=t.length+il(n)}),e}function Lo(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function _n(r){return!!r&&"integerValue"in r}function yn(r){return!!r&&"doubleValue"in r}function $t(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Ps(e)===1&&e[zn]&&!!e[zn].stringValue}function Er(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Ps(e)===1&&e[Lr]?.integerValue!==void 0}function Qn(r){return _n(r)||yn(r)||!!r&&Er(r)||!!r&&$t(r)}function _r(r){return!!r&&"arrayValue"in r}function Lt(r){return!!r&&"nullValue"in r}function nt(r){return!(!yn(r)||!isNaN(Number(r.doubleValue)))||!(!$t(r)||oD(r)!=="NaN")}function Ds(r){return!!r&&"mapValue"in r}function gu(r){if(!r.mapValue?.fields)return re.we;let e=r.mapValue.fields,t=e[Ch]?.stringValue;if(t&&Ly[t])return Ly[t];if(Ps(e)===1){let n=Object.keys(e);return aD[n[0]]??re.we}return re.we}function Kf(r){return(r?.mapValue?.fields||{})[Ch]?.stringValue===Eh}function Jf(r){return(r?.mapValue?.fields||{})[Ns]?.arrayValue}function yo(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return Fr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=yo(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=yo(r.arrayValue.values[t]);return e}return{...r}}function iS(r){if("nullValue"in r)return Wn;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return Lo(Cr.empty(),$.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return X(35942,{value:r});switch(gu(r)){case re.ge:return nD;case re.Ie:return rD;case re.Ve:return sD;case re.de:return{bytesValue:""};case re.Pe:return iD;case re.Re:case re.Ae:return{doubleValue:NaN};case re.fe:return Yg;case re.me:return Xg;default:return{mapValue:{}}}}function aS(r){if("nullValue"in r)return Yg;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return sD;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return Lo(Cr.empty(),$.empty());if("referenceValue"in r)return rD;if("geoPointValue"in r)return iD;if("arrayValue"in r)return nD;if(!("mapValue"in r))return X(61959,{value:r});switch(gu(r)){case re.ge:return{mapValue:{}};case re.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case re.Ve:return{stringValue:""};case re.de:return Lo(Cr.empty(),$.empty());case re.Pe:return{arrayValue:{}};case re.Re:case re.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case re.fe:return{booleanValue:!1};case re.me:return Cs;default:return Xg}}function qy(r,e){let t=dt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function jy(r,e){let t=dt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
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
 */var it=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Ds(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=yo(t)}setAll(e){let t=Ge.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=yo(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());Ds(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Qt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Ds(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Fr(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(yo(this.value))}};function fD(r){let e=[];return Fr(r.fields,(t,n)=>{let s=new Ge([t]);if(Ds(n)&&!(function(a){return sS.has(gu(a))})(n)){let i=fD(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Ft(e)}/**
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
 */function Zg(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:xi(e)?"-0":e}}function vi(r){return{integerValue:""+r}}function _h(r,e,t){return eD(e)?vi(e):Zg(r,e)}/**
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
 */var Mi=class{constructor(){this._=void 0}};function oS(r,e,t){return r instanceof xs?(function(s,i){let a={fields:{[$w]:{stringValue:Qw},[Xw]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&gh(i)&&(i=du(i)),i&&(a.fields[Yw]=i),{mapValue:a}})(t,e):r instanceof yr?pD(r,e):r instanceof wr?gD(r,e):r instanceof Dr?(function(s,i){let a=dD(s,i),o=Ky(a)+Ky(s.De);return $t(a)||$t(s.De)?{mapValue:{fields:{[zn]:{stringValue:o.toString()}}}}:Er(a)?yn(s.De)?{doubleValue:o}:_n(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[Lr]:vi(o)}}}:_n(a)&&(_n(s.De)||Er(s.De))?vi(o):Zg(s.serializer,o)})(r,e):r instanceof ks?(function(s,i){return!Qn(i)||nt(s.De)?s.De:nt(i)?i:Fo(s.De,i)<0?s.De:i})(r,e):r instanceof Fs?(function(s,i){return!Qn(i)||nt(s.De)?s.De:nt(i)?i:Fo(s.De,i)>0?s.De:i})(r,e):void 0}function uS(r,e,t){return r instanceof yr?pD(r,e):r instanceof wr?gD(r,e):t}function dD(r,e){return r instanceof Dr?Qn(e)?e:{integerValue:0}:null}var xs=class extends Mi{},yr=class extends Mi{constructor(e){super(),this.elements=e}};function pD(r,e){let t=mD(e);for(let n of r.elements)t.some(s=>Qt(s,n))||t.push(n);return{arrayValue:{values:t}}}var wr=class extends Mi{constructor(e){super(),this.elements=e}};function gD(r,e){let t=mD(e);for(let n of r.elements)t=t.filter(s=>!Qt(s,n));return{arrayValue:{values:t}}}var Vo=class extends Mi{constructor(e,t){super(),this.serializer=e,this.De=t}},Dr=class extends Vo{},ks=class extends Vo{},Fs=class extends Vo{};function Ky(r){return _n(r)?Ae(r.integerValue):yn(r)?Ae(r.doubleValue):Er(r)?Ae(r.mapValue.fields[Lr].integerValue):$t(r)?parseFloat(r.mapValue.fields[zn].stringValue):0}function mD(r){return _r(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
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
 */var zf=class{constructor(e,t){this.field=e,this.transform=t}};function cS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof yr&&s instanceof yr||n instanceof wr&&s instanceof wr?Ni(n.elements,s.elements,Qt):n instanceof Dr&&s instanceof Dr||n instanceof ks&&s instanceof ks||n instanceof Fs&&s instanceof Fs?Qt(n.De,s.De):n instanceof xs&&s instanceof xs})(r.transform,e.transform)}var Wf=class{constructor(e,t){this.version=e,this.transformResults=t}},_t=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Wc(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Gi=class{};function CD(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Ls(r.key,_t.none()):new Ir(r.key,r.data,_t.none());{let t=r.data,n=it.empty(),s=new _e(Ge.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new on(r.key,n,new Ft(s.toArray()),_t.none())}}function lS(r,e,t){r instanceof Ir?(function(s,i,a){let o=s.value.clone(),c=zy(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof on?(function(s,i,a){if(!Wc(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=zy(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(ED(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function wo(r,e,t,n){return r instanceof Ir?(function(i,a,o,c){if(!Wc(i.precondition,a))return o;let l=i.value.clone(),h=Wy(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof on?(function(i,a,o,c){if(!Wc(i.precondition,a))return o;let l=Wy(i.fieldTransforms,c,a),h=a.data;return h.setAll(ED(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))})(r,e,t,n):(function(i,a,o){return Wc(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function hS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=dD(n.transform,s||null);i!=null&&(t===null&&(t=it.empty()),t.set(n.field,i))}return t||null}function Jy(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ni(n,s,(i,a)=>cS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Ir=class extends Gi{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},on=class extends Gi{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function ED(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function zy(r,e,t){let n=new Map;j(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,uS(a,o,t[s]))}return n}function Wy(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,oS(i,a,e))}return n}var Ls=class extends Gi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},al=class extends Gi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var $n=class{constructor(e,t){this.position=e,this.inclusive=t}};function Qy(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=$.comparator($.fromName(a.referenceValue),t.key):n=dt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function $y(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Qt(r.position[t],e.position[t]))return!1;return!0}/**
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
 */var ol=class{},de=class r extends ol{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Yf(e,t,n):t==="array-contains"?new ed(e,n):t==="in"?new ul(e,n):t==="not-in"?new td(e,n):t==="array-contains-any"?new nd(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Xf(e,n):new Zf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(dt(t,this.value)):t!==null&&Ue(this.value)===Ue(t)&&this.matchesComparison(dt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ee=class r extends ol{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return Ui(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function Ui(r){return r.op==="and"}function Qf(r){return r.op==="or"}function em(r){return _D(r)&&Ui(r)}function _D(r){for(let e of r.filters)if(e instanceof Ee)return!1;return!0}function $f(r){if(r instanceof de)return r.field.canonicalString()+r.op.toString()+Vi(r.value);if(em(r))return r.filters.map(e=>$f(e)).join(",");{let e=r.filters.map(t=>$f(t)).join(",");return`${r.op}(${e})`}}function yD(r,e){return r instanceof de?(function(n,s){return s instanceof de&&n.op===s.op&&n.field.isEqual(s.field)&&Qt(n.value,s.value)})(r,e):r instanceof Ee?(function(n,s){return s instanceof Ee&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&yD(a,s.filters[o]),!0):!1})(r,e):void X(19439)}function wD(r,e){let t=r.filters.concat(e);return Ee.create(t,r.op)}function DD(r){return r instanceof de?(function(t){return`${t.field.canonicalString()} ${t.op} ${Vi(t.value)}`})(r):r instanceof Ee?(function(t){return t.op.toString()+" {"+t.getFilters().map(DD).join(" ,")+"}"})(r):"Filter"}var Yf=class extends de{constructor(e,t,n){super(e,t,n),this.key=$.fromName(n.referenceValue)}matches(e){let t=$.comparator(e.key,this.key);return this.matchesComparison(t)}},Xf=class extends de{constructor(e,t){super(e,"in",t),this.keys=ID("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Zf=class extends de{constructor(e,t){super(e,"not-in",t),this.keys=ID("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function ID(r,e){return(e.arrayValue?.values||[]).map(t=>$.fromName(t.referenceValue))}var ed=class extends de{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return _r(t)&&xo(t.arrayValue,this.value)}},ul=class extends de{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&xo(this.value.arrayValue,t)}},td=class extends de{constructor(e,t){super(e,"not-in",t)}matches(e){if(xo(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!xo(this.value.arrayValue,t)}},nd=class extends de{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!_r(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>xo(this.value.arrayValue,n))}};/**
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
 */var Vs=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function BS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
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
 */var se=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Te(0,0))}static max(){return new r(new Te(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var at=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,se.min(),se.min(),se.min(),it.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,se.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,se.min(),se.min(),it.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,se.min(),se.min(),it.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(se.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=it.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=it.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=se.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Hi=-1,Ms=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function rd(r){return r.fields.find(e=>e.kind===2)}function hs(r){return r.fields.filter(e=>e.kind!==2)}Ms.UNKNOWN_ID=-1;var Is=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var qi=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,Yt.min())}};function TD(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=se.fromTimestamp(n===1e9?new Te(t+1,0):new Te(t,n));return new Yt(s,$.empty(),e)}function AD(r){return new Yt(r.readTime,r.key,Hi)}var Yt=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(se.min(),$.empty(),Hi)}static max(){return new r(se.max(),$.empty(),Hi)}};function tm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=$.comparator(r.documentKey,e.documentKey),t!==0?t:ae(r.largestBatchId,e.largestBatchId))}/**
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
 */var sd=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function id(r,e=null,t=[],n=[],s=null,i=null,a=null){return new sd(r,e,t,n,s,i,a)}function cl(r){let e=te(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>$f(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),mh(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Vi(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Vi(n)).join(",")),e.Me=t}return e.Me}function nm(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!BS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!yD(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!$y(r.startAt,e.startAt)&&$y(r.endAt,e.endAt)}function Mn(r){return!!r.isCorePipeline}function rm(r){return!!r.path&&$.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ll(r,e){return r.filters.filter(t=>t instanceof de&&t.field.isEqual(e))}function Yy(r,e,t){let n=Wn,s=!0;for(let i of ll(r,e)){let a=Wn,o=!0;switch(i.op){case"<":case"<=":a=iS(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Yg}qy({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];qy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function Xy(r,e,t){let n=Cs,s=!0;for(let i of ll(r,e)){let a=Cs,o=!0;switch(i.op){case">=":case">":a=aS(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Xg}jy({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];jy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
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
 */var ji=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function bD(r,e,t,n,s,i,a,o){return new ji(r,e,t,n,s,i,a,o)}function Ba(r){return new ji(r)}function Zy(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function fS(r){return $.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function vD(r){return r.collectionGroup!==null}function Si(r){let e=te(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new _e(Ge.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Vs(i,n))}),t.has(Ge.keyField().canonicalString())||e.Ne.push(new Vs(Ge.keyField(),n))}return e.Ne}function Vt(r){let e=te(r);return e.Be||(e.Be=dS(e,Si(r))),e.Be}function dS(r,e){if(r.limitType==="F")return id(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Vs(s.field,i)});let t=r.endAt?new $n(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new $n(r.startAt.position,r.startAt.inclusive):null;return id(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function hl(r,e,t){return new ji(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function pS(r,e){return nm(Vt(r),Vt(e))&&r.limitType===e.limitType}function Do(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>DD(s)).join(", ")}]`),mh(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Vi(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Vi(s)).join(",")),`Target(${n})`})(Vt(r))}; limitType=${r.limitType})`}function yh(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):$.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of Si(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=Qy(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,Si(n),s)||n.endAt&&!(function(a,o,c){let l=Qy(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,Si(n),s))})(r,e)}function sm(r){return(e,t)=>{let n=!1;for(let s of Si(r)){let i=gS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function gS(r,e,t){let n=r.field.isKeyField()?$.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?dt(c,l):X(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return X(19790,{direction:r.dir})}}/**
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
 */var ad=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var Ve,me;function mS(r){switch(r){case L.OK:return X(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return X(15467,{code:r})}}function SD(r){if(r===void 0)return Fe("GRPC error has no .code"),L.UNKNOWN;switch(r){case Ve.OK:return L.OK;case Ve.CANCELLED:return L.CANCELLED;case Ve.UNKNOWN:return L.UNKNOWN;case Ve.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Ve.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Ve.INTERNAL:return L.INTERNAL;case Ve.UNAVAILABLE:return L.UNAVAILABLE;case Ve.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Ve.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Ve.NOT_FOUND:return L.NOT_FOUND;case Ve.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Ve.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Ve.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Ve.ABORTED:return L.ABORTED;case Ve.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Ve.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Ve.DATA_LOSS:return L.DATA_LOSS;default:return X(39323,{code:r})}}(me=Ve||(Ve={}))[me.OK=0]="OK",me[me.CANCELLED=1]="CANCELLED",me[me.UNKNOWN=2]="UNKNOWN",me[me.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",me[me.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",me[me.NOT_FOUND=5]="NOT_FOUND",me[me.ALREADY_EXISTS=6]="ALREADY_EXISTS",me[me.PERMISSION_DENIED=7]="PERMISSION_DENIED",me[me.UNAUTHENTICATED=16]="UNAUTHENTICATED",me[me.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",me[me.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",me[me.ABORTED=10]="ABORTED",me[me.OUT_OF_RANGE=11]="OUT_OF_RANGE",me[me.UNIMPLEMENTED=12]="UNIMPLEMENTED",me[me.INTERNAL=13]="INTERNAL",me[me.UNAVAILABLE=14]="UNAVAILABLE",me[me.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var un=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Fr(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return Jw(this.inner)}size(){return this.innerSize}};/**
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
 */var CS=new be($.comparator);function qe(){return CS}var RD=new be($.comparator);function fs(...r){let e=RD;for(let t of r)e=e.insert(t.key,t);return e}function PD(r){let e=RD;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Jt(){return Io()}function ND(){return Io()}function Io(){return new un(r=>r.toString(),(r,e)=>r.isEqual(e))}var ES=new be($.comparator),_S=new _e($.comparator);function ue(...r){let e=_S;for(let t of r)e=e.add(t);return e}var yS=new _e(ae);function im(){return yS}/**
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
 */var wS=null;/**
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
 */function DS(){return new TextEncoder}/**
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
 */var IS=new Fn([4294967295,4294967295],0);function ew(r){let e=DS().encode(r),t=new df;return t.update(e),new Uint8Array(t.digest())}function tw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Fn([t,n],0),new Fn([s,i],0)]}var od=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Es(`Invalid padding: ${t}`);if(n<0)throw new Es(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Es(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Es(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Fn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Fn.fromNumber(n)));return s.compare(IS)===1&&(s=new Fn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=ew(e),[n,s]=tw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=ew(e),[n,s]=tw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Es=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var Ki=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Mo.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(se.min(),s,new be(ae),qe(),qe(),ue())}},Mo=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,ue(),ue(),ue())}};/**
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
 */var Ri=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},Bl=class{constructor(e,t){this.targetId=e,this.Ge=t}},fl=class{constructor(e,t,n=we.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},dl=class{constructor(e){this.targetId=e,this.je=0,this.ze=nw(),this.He=we.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=ue(),t=ue(),n=ue();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:X(38017,{changeType:i})}}),new Mo(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=nw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,j(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},fo="WatchChangeAggregator",ud=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=qe(),this.Et=Mc(),this.ht=qe(),this.Tt=Mc(),this.Pt=new be(ae)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:X(56790,{state:e.state})}else G(fo,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Mn(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:rm(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new $(Mn(i)?pe.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,at.newNoDocument(a,se.min()))}else j(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}wS?.o((function(h,f,p,C,g){let S={localCacheCount:h,existenceFilterCount:f.count,databaseId:p.database,projectId:p.projectId},O=f.unchangedNames;return O&&(S.bloomFilter={applied:g===0,hashCount:O?.hashCount??0,bitmapLength:O?.bits?.bitmap?.length??0,padding:O?.bits?.padding??0,mightContain:U=>C?.mightContain(U)??!1}),S})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=an(n).toUint8Array()}catch(c){if(c instanceof rl)return Wt("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new od(a,s,i)}catch(c){return Wt(c instanceof Es?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=Mn(o.target)?pe.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new $(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,at.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=ue();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Ki(e,t,this.Pt,this.lt,this.ht,n);return this.lt=qe(),this.Et=Mc(),this.ht=qe(),this.Tt=Mc(),this.Pt=new be(ae),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void G(fo,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Mn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Mn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):G(fo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(G(fo,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new dl(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new _e(ae),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new _e(ae),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||G(fo,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new dl(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Mc(){return new be($.comparator)}function nw(){return new be($.comparator)}var TS={asc:"ASCENDING",desc:"DESCENDING"},AS={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},bS={and:"AND",or:"OR"},cd=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function ld(r,e){return r.useProto3Json||mh(e)?e:{value:e}}function Ts(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function am(r){let e=Jn(r);return new Te(e.seconds,e.nanos)}function hd(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Qc(r,e){return Ts(r,e.toTimestamp())}function yt(r){return j(!!r,49232),se.fromTimestamp(am(r))}function om(r,e){return Bd(r,e).canonicalString()}function Bd(r,e){let t=(function(s){return new pe(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function OD(r){let e=pe.fromString(r);return j(qD(e),10190,{key:e.toString()}),e}function Go(r,e){return om(r.databaseId,e.path)}function As(r,e){let t=OD(e);if(t.get(1)!==r.databaseId.projectId)throw new q(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new q(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new $(FD(t))}function xD(r,e){return om(r.databaseId,e)}function kD(r){let e=OD(r);return e.length===4?pe.emptyPath():FD(e)}function fd(r){return new pe(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function FD(r){return j(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function rw(r,e,t){return{name:Go(r,e),fields:t.value.mapValue.fields}}function vS(r,e,t){let n=As(r,e.name),s=yt(e.updateTime),i=e.createTime?yt(e.createTime):se.min(),a=new it({mapValue:{fields:e.fields}}),o=at.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function SS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:X(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(j(h===void 0||typeof h=="string",58123),we.fromBase64String(h||"")):(j(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),we.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?L.UNKNOWN:SD(l.code);return new q(h,l.message||"")})(a);t=new fl(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=As(r,n.document.name),i=yt(n.document.updateTime),a=n.document.createTime?yt(n.document.createTime):se.min(),o=new it({mapValue:{fields:n.document.fields}}),c=at.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new Ri(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=As(r,n.document),i=n.readTime?yt(n.readTime):se.min(),a=at.newNoDocument(s,i),o=n.removedTargetIds||[];t=new Ri([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=As(r,n.document),i=n.removedTargetIds||[];t=new Ri([],i,s,null)}else{if(!("filter"in e))return X(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new ad(s,i),o=n.targetId;t=new Bl(o,a)}}return t}function pl(r,e){let t;if(e instanceof Ir)t={update:rw(r,e.key,e.value)};else if(e instanceof Ls)t={delete:Go(r,e.key)};else if(e instanceof on)t={update:rw(r,e.key,e.data),updateMask:kS(e.fieldMask)};else{if(!(e instanceof al))return X(16599,{Lt:e.type});t={verify:Go(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof xs)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof yr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof wr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Dr)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof ks)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof Fs)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw X(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Qc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:X(27497)})(r,e.precondition)),t}function dd(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?_t.updateTime(yt(i.updateTime)):i.exists!==void 0?_t.exists(i.exists):_t.none()})(e.currentDocument):_t.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)j(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new xs;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new yr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new wr(h)}else"increment"in o?c=new Dr(a,o.increment):"minimum"in o?c=new ks(a,o.minimum):"maximum"in o?c=new Fs(a,o.maximum):X(16584,{proto:o});let l=Ge.fromServerFormat(o.fieldPath);return new zf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=As(r,e.update.name),i=new it({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Ft(l.map(h=>Ge.fromServerFormat(h)))})(e.updateMask);return new on(s,i,a,t,n)}return new Ir(s,i,t,n)}if(e.delete){let s=As(r,e.delete);return new Ls(s,t)}if(e.verify){let s=As(r,e.verify);return new al(s,t)}return X(1463,{proto:e})}function RS(r,e){return r&&r.length>0?(j(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?yt(s.updateTime):yt(i);return a.isEqual(se.min())&&(a=yt(i)),new Wf(a,s.transformResults||[])})(t,e))):[]}function LD(r,e){return{documents:[xD(r,e.path)]}}function VD(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=xD(r,s);let i=(function(l){if(l.length!==0)return HD(Ee.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(p){return{field:Di(p.field),direction:NS(p.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=ld(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function MD(r){let e=kD(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){j(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(f){let p=UD(f);return p instanceof Ee&&em(p)?p.getFilters():[p]})(t.where));let a=[];t.orderBy&&(a=(function(f){return f.map(p=>(function(g){return new Vs(Ii(g.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(p))})(t.orderBy));let o=null;t.limit&&(o=(function(f){let p;return p=typeof f=="object"?f.value:f,mh(p)?null:p})(t.limit));let c=null;t.startAt&&(c=(function(f){let p=!!f.before,C=f.values||[];return new $n(C,p)})(t.startAt));let l=null;return t.endAt&&(l=(function(f){let p=!f.before,C=f.values||[];return new $n(C,p)})(t.endAt)),bD(e,s,a,i,o,"F",c,l)}function PS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function GD(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function UD(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Ii(t.unaryFilter.field);return de.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Ii(t.unaryFilter.field);return de.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Ii(t.unaryFilter.field);return de.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Ii(t.unaryFilter.field);return de.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return X(61313);default:return X(60726)}})(r):r.fieldFilter!==void 0?(function(t){return de.create(Ii(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return X(58110);default:return X(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Ee.create(t.compositeFilter.filters.map(n=>UD(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return X(1026)}})(t.compositeFilter.op))})(r):X(30097,{filter:r})}function NS(r){return TS[r]}function OS(r){return AS[r]}function xS(r){return bS[r]}function Di(r){return{fieldPath:r.canonicalString()}}function Ii(r){return Ge.fromServerFormat(r.fieldPath)}function HD(r){return r instanceof de?(function(t){if(t.op==="=="){if(nt(t.value))return{unaryFilter:{field:Di(t.field),op:"IS_NAN"}};if(Lt(t.value))return{unaryFilter:{field:Di(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(nt(t.value))return{unaryFilter:{field:Di(t.field),op:"IS_NOT_NAN"}};if(Lt(t.value))return{unaryFilter:{field:Di(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Di(t.field),op:OS(t.op),value:t.value}}})(r):r instanceof Ee?(function(t){let n=t.getFilters().map(s=>HD(s));return n.length===1?n[0]:{compositeFilter:{op:xS(t.op),filters:n}}})(r):X(54877,{filter:r})}function kS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function qD(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function jD(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Uo(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function gl(r){return{stringValue:r}}/**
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
 */function wh(r){return new cd(r,!0)}/**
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
 */var Ji=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var zi=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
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
 */var In=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new q(L.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(we.fromBase64String(e),t)}catch(n){throw new q(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(we.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(fu(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};In._jsonSchemaVersion="firestore/bytes/1.0",In._jsonSchema={type:Le("string",In._jsonSchemaVersion),bytes:Le("string"),subtype:{...Le("number"),optional:!0}};/**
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
 */var Wi=class{constructor(e){this.stringValue=e,this.value=ye.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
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
 */var pt=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ge(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function KD(){return new pt(Cn)}/**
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
 */var Qi=class{constructor(e){this._methodName=e}};/**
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
 */var Hn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(fu(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};Hn._jsonSchemaVersion="firestore/geoPoint/1.0",Hn._jsonSchema={type:Le("string",Hn._jsonSchemaVersion),latitude:Le("number"),longitude:Le("number")};/**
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
 */var $i=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Gs=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Gs.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var Us=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};Us.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var Ze=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ze.UNAUTHENTICATED=new Ze(null),Ze.GOOGLE_CREDENTIALS=new Ze("google-credentials-uid"),Ze.FIRST_PARTY=new Ze("first-party-uid"),Ze.MOCK_USER=new Ze("mock-user");/**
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
 */var Mt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var pd=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ml=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ze.UNAUTHENTICATED))}shutdown(){}};var Cl=class{constructor(e){this.Qt=e,this.currentUser=Ze.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){j(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new Mt;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Mt,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Mt)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(j(typeof n.accessToken=="string",31837,{Gt:n}),new pd(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return j(e===null||typeof e=="string",2055,{jt:e}),new Ze(e)}},gd=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},md=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new gd(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Ze.FIRST_PARTY))}shutdown(){}invalidateToken(){}},El=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},_l=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Nt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){j(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return G("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,G("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new El(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(j(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new El(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function JD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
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
 */var Cd=class{nn(e){}shutdown(){}};/**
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
 */var sw="ConnectivityMonitor",yl=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){G(sw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){G(sw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Gc=null;function Ed(){return Gc===null?Gc=(function(){return 268435456+Math.round(2147483648*Math.random())})():Gc++,"0x"+Gc.toString(16)}/**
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
 */var Of="RestConnection",FS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},_d=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===sl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=Ed(),o=this.An(e,t.toUriEncodedString());G(Of,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=zr(l);return this.dn(e,o,c,n,h).then(f=>(G(Of,`Received RPC '${e}' ${a}: `,f),f),f=>{throw Wt(Of,`RPC '${e}' ${a} failed with error: `,f,"url: ",o,"request:",n),f})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ha})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=FS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var yd=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var ht="WebChannelConnection",po=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},wl=class r extends _d{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Cf();po(e,mf.STAT_EVENT,t=>{t.stat===bc.PROXY?G(ht,"STAT_EVENT: detected buffering proxy"):t.stat===bc.NOPROXY&&G(ht,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=Ed();return new Promise((o,c)=>{let l=new pf;l.setWithCredentials(!0),l.listenOnce(gf.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case oo.NO_ERROR:let f=l.getResponseJson();G(ht,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(f)),o(f);break;case oo.TIMEOUT:G(ht,`RPC '${e}' ${a} timed out`),c(new q(L.DEADLINE_EXCEEDED,"Request time out"));break;case oo.HTTP_ERROR:let p=l.getStatus();if(G(ht,`RPC '${e}' ${a} failed with status:`,p,"response text:",l.getResponseText()),p>0){let C=l.getResponseJson();Array.isArray(C)&&(C=C[0]);let g=C?.error;if(g&&g.status&&g.message){let S=(function(U){let z=U.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(z)>=0?z:L.UNKNOWN})(g.status);c(new q(S,g.message))}else c(new q(L.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new q(L.UNAVAILABLE,"Connection failed."));break;default:X(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{G(ht,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);G(ht,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=Ed(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");G(ht,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let f=!1,p=!1,C=new yd({mn:g=>{p?G(ht,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(f||(G(ht,`Opening RPC '${e}' stream ${s} transport.`),h.open(),f=!0),G(ht,`RPC '${e}' stream ${s} sending:`,g),h.send(g))},pn:()=>h.close()});return po(h,li.EventType.OPEN,()=>{p||(G(ht,`RPC '${e}' stream ${s} transport opened.`),C.Dn())}),po(h,li.EventType.CLOSE,()=>{p||(p=!0,G(ht,`RPC '${e}' stream ${s} transport closed`),C.Fn(),this.qn(h))}),po(h,li.EventType.ERROR,g=>{p||(p=!0,Wt(ht,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),C.Fn(new q(L.UNAVAILABLE,"The operation could not be completed")))}),po(h,li.EventType.MESSAGE,g=>{if(!p){let S=g.data[0];j(!!S,16349);let O=S,U=O?.error||O[0]?.error;if(U){G(ht,`RPC '${e}' stream ${s} received error:`,U);let z=U.status,H=(function(oe){let T=Ve[oe];if(T!==void 0)return SD(T)})(z),J=U.message;z==="NOT_FOUND"&&J.includes("database")&&J.includes("does not exist")&&J.includes(this.databaseId.database)&&Wt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),H===void 0&&(H=L.INTERNAL,J="Unknown error status: "+z+" with message "+U.message),p=!0,C.Fn(new q(H,J)),h.close()}else G(ht,`RPC '${e}' stream ${s} received:`,S),C.On(S)}}),r.Nn(),setTimeout(()=>{C.Cn()},0),C}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Ef()}};/**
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
 */function LS(r){return new wl(r)}wl.Bn=!1;var Dl=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&G("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var iw="PersistentStream",Il=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Dl(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(Fe(t.toString()),Fe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new q(L.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return G(iw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(G(iw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},wd=class extends Il{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=SS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return se.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?se.min():a.readTime?yt(a.readTime):se.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=fd(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=Mn(c)?{pipelineQuery:GD(i,c)}:rm(c)?{documents:LD(i,c)}:{query:VD(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=hd(i,a.resumeToken);let l=ld(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(se.min())>0){o.readTime=Ts(i,a.snapshotVersion.toTimestamp());let l=ld(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=PS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=fd(this.serializer),t.removeTarget=e,this.Pr(t)}},Dd=class extends Il{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return j(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,j(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){j(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=RS(e.writeResults,e.commitTime),n=yt(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=fd(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>pl(this.serializer,n))};this.Pr(t)}};/**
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
 */var Id=class{},Td=class extends Id{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new q(L.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Bd(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new q(L.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Bd(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new q(L.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function VS(r,e,t,n){return new Td(r,e,t,n)}/**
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
 */var MS="ComponentProvider",aw=new Map;function GS(r,e,t,n,s){return new Hf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,JD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var ow={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},zD=41943040,vt=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};vt.DEFAULT_COLLECTION_PERCENTILE=10,vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,vt.DEFAULT=new vt(zD,vt.DEFAULT_COLLECTION_PERCENTILE,vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),vt.DISABLED=new vt(-1,0,0);/**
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
 */var Bt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Bt.Lr=-1;/**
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
 */var WD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Tl=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function Vr(r){if(r.code!==L.FAILED_PRECONDITION||r.message!==WD)throw r;G("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var P=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&X(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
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
 */var kt="SimpleDb",Al=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new bs(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new Mt,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new bs(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=um(n.target.error);this.$r.reject(new bs(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(G(kt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new bd(t)}},Tr=class r{static delete(e){return G(kt,"Removing database:",e),ds(BB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Hu())return!1;if(r.Qr())return!0;let e=xe(),t=r.qr(e),n=0<t&&t<10,s=QD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(xe())===12.2&&Fe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(G(kt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new bs(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new q(L.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new q(L.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new bs(e,a))},s.onupgradeneeded=i=>{G(kt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{G(kt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=Al.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),P.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(G(kt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function QD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Ad=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return ds(this.Yr.delete())}},bs=class extends q{constructor(e,t){super(L.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function Mr(r){return r.name==="IndexedDbTransactionError"}var bd=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(G(kt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(G(kt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),ds(n)}add(e){return G(kt,"ADD",this.store.name,e,e),ds(this.store.add(e))}get(e){return ds(this.store.get(e)).next(t=>(t===void 0&&(t=null),G(kt,"GET",this.store.name,e,t),t))}delete(e){return G(kt,"DELETE",this.store.name,e),ds(this.store.delete(e))}count(){return G(kt,"COUNT",this.store.name),ds(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new P((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new P((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){G(kt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new P((n,s)=>{t.onerror=i=>{let a=um(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new P((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new Ad(o),l=t(o.primaryKey,o.value,c);if(l instanceof P){let h=l.catch(f=>(c.done(),P.reject(f)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>P.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function ds(r){return new P((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=um(n.target.error);t(s)}})}var uw=!1;function um(r){let e=Tr.qr(xe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return uw||(uw=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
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
 */var cw="LruGarbageCollector",$D=1048576;function lw([r,e],[t,n]){let s=ae(r,t);return s===0?ae(e,n):s}var vd=class{constructor(e){this.ui=e,this.buffer=new _e(lw),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();lw(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},bl=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){G(cw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Mr(t)?G(cw,"Ignoring IndexedDB error during garbage collection: ",t):await Vr(t)}await this.Ti(3e5)})}},Sd=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return P.resolve(Bt.Lr);let n=new vd(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(ow)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ow):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,a=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(n=f,o=Date.now(),this.removeTargets(e,n,t))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(f=>(l=Date.now(),yi()<=fe.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${f} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}};function YD(r,e){return new Sd(r,e)}/**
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
 */var US="firestore.googleapis.com",hw=!0,vl=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new q(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=US,this.ssl=hw}else this.host=e.host,this.ssl=e.ssl??hw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=zD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<$D)throw new q(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Ww("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=JD(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new q(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new q(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new q(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new q(L.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},cm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new vl({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new vl(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new ml;switch(n.type){case"firstParty":return new md(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new q(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=aw.get(t);n&&(G(MS,"Removing Datastore"),aw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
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
 */var Yi=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},je=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new qn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(fu(t,r._jsonSchema))return new r(e,n||null,new $(pe.fromString(t.referencePath)))}};je._jsonSchemaVersion="firestore/documentReference/1.0",je._jsonSchema={type:Le("string",je._jsonSchemaVersion),referencePath:Le("string")};var qn=class r extends Yi{constructor(e,t,n){super(e,t,Ba(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new je(this.firestore,null,new $(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function fa(r,e,...t){if(r=Pe(r),zw("collection","path",e),r instanceof cm){let n=pe.fromString(e,...t);return xy(n),new qn(r,null,n)}{if(!(r instanceof je||r instanceof qn))throw new q(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(pe.fromString(e,...t));return xy(n),new qn(r.firestore,null,n)}}function Rn(r,e,...t){if(r=Pe(r),arguments.length===1&&(e=Pi.newId()),zw("doc","path",e),r instanceof cm){let n=pe.fromString(e,...t);return Oy(n),new je(r,null,new $(n))}{if(!(r instanceof je||r instanceof qn))throw new q(L.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(pe.fromString(e,...t));return Oy(n),new je(r.firestore,r instanceof qn?r.converter:null,new $(n))}}/**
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
 */var Xi=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var Gt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(fu(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new q(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Gt._jsonSchemaVersion="firestore/vectorValue/1.0",Gt._jsonSchema={type:Le("string",Gt._jsonSchemaVersion),vectorValues:Le("object")};/**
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
 */var HS=/^__.*__$/,Rd=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new on(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ir(e,this.data,t,this.fieldTransforms)}},Sl=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new on(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function XD(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X(40011,{dataSource:r})}}var Pd=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Rl(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(XD(this.dataSource)&&HS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},Nd=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||wh(e)}createContext(e,t,n,s=!1){return new Pd({dataSource:e,methodName:t,targetDoc:n,path:Ge.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function lm(r){let e=r._freezeSettings(),t=wh(r._databaseId);return new Nd(r._databaseId,!!e.ignoreUndefinedProperties,t)}function hm(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Bm("Data must be an object, but it was:",a,n);let o=tI(n,a),c,l;if(i.merge)c=new Ft(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let f of i.mergeFields){let p=Ar(e,f,t);if(!a.contains(p))throw new q(L.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);sI(h,p)||h.push(p)}c=new Ft(h),l=a.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,l=a.fieldTransforms;return new Rd(new it(o),c,l)}var Ho=class r extends Qi{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function ZD(r,e,t,n){let s=r.createContext(1,e,t);Bm("Data must be an object, but it was:",s,n);let i=[],a=it.empty();Fr(n,(c,l)=>{let h=fm(e,c,t);l=Pe(l);let f=s.childContextForFieldPath(h);if(l instanceof Ho)i.push(h);else{let p=Hs(l,f);p!=null&&(i.push(h),a.set(h,p))}});let o=new Ft(i);return new Sl(a,o,s.fieldTransforms)}function eI(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[Ar(e,n,t)],c=[s];if(i.length%2!=0)throw new q(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)o.push(Ar(e,i[p])),c.push(i[p+1]);let l=[],h=it.empty();for(let p=o.length-1;p>=0;--p)if(!sI(l,o[p])){let C=o[p],g=c[p];g=Pe(g);let S=a.childContextForFieldPath(C);if(g instanceof Ho)l.push(C);else{let O=Hs(g,S);O!=null&&(l.push(C),h.set(C,O))}}let f=new Ft(l);return new Sl(h,f,a.fieldTransforms)}function Hs(r,e,t){if(rI(r=Pe(r)))return Bm("Unsupported field value:",e,r),tI(r,e);if(r instanceof Qi)return(function(s,i){if(!XD(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=Hs(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=Pe(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return _h(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Te.fromDate(s);return{timestampValue:Ts(i.serializer,o)}}if(s instanceof Te){let o=new Te(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ts(i.serializer,o)}}if(nI(s)){let o=Te.fromInstant(s),c=new Te(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:Ts(i.serializer,c)}}if(s instanceof Hn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof In)return s.subtype===0?{bytesValue:hd(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),f=new Uint8Array(h.length+1);return f[0]=l.subtype,f.set(h,1),{mapValue:{fields:{[Li]:{bytesValue:hd(c,we.fromUint8Array(f))}}}}})(i.serializer,s);if(s instanceof je){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:om(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Gt)return(function(c,l){let h=c instanceof Gt?c.toArray():c;return{mapValue:{fields:{[Ch]:{stringValue:Eh},[Ns]:{arrayValue:{values:h.map(p=>{if(typeof p!="number")throw l.createError("VectorValues must only contain numeric values.");return Zg(l.serializer,p)})}}}}}})(s,i);if(s instanceof Xi)return(function(c){return{mapValue:{fields:{[En]:{mapValue:{fields:{[ki]:{stringValue:c.pattern},[Fi]:{stringValue:c.options}}}}}}}})(s);if(s instanceof Ji)return(function(c){return{mapValue:{fields:{[Os]:{stringValue:c.value}}}}})(s);if(s instanceof $i)return(function(c){return{mapValue:{fields:{[Lr]:vi(c.value)}}}})(s);if(s instanceof Wi)return(function(c){return{mapValue:{fields:{[zn]:{stringValue:c.stringValue}}}}})(s);if(s instanceof zi)return(function(c){return{mapValue:{fields:{[Un]:{mapValue:{fields:{[No]:vi(c.seconds),[Oo]:vi(c.increment)}}}}}}})(s);if(s instanceof Us)return(function(){return{mapValue:{fields:{[$g]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Gs)return(function(){return{mapValue:{fields:{[pu]:{nullValue:"NULL_VALUE"}}}}})();if(jD(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${ph(s)}`)})(r,e)}function tI(r,e){let t={};return Jw(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Fr(r,(n,s)=>{let i=Hs(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function nI(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function rI(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Te||r instanceof Hn||r instanceof In||r instanceof je||r instanceof Qi||r instanceof Gt||r instanceof Us||r instanceof Gs||r instanceof $i||r instanceof Wi||r instanceof Xi||r instanceof Ji||r instanceof zi||nI(r)||jD(r))}function Bm(r,e,t){if(!rI(t)||!Bu(t)){let n=ph(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Ar(r,e,t){if((e=Pe(e))instanceof pt)return e._internalPath;if(typeof e=="string")return fm(r,e);throw Rl("Field path arguments must be of type string or ",r,!1,void 0,t)}var qS=new RegExp("[~\\*/\\[\\]]");function fm(r,e,t){if(e.search(qS)>=0)throw Rl(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new pt(...e.split("."))._internalPath}catch{throw Rl(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Rl(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new q(L.INVALID_ARGUMENT,o+r+c)}function sI(r,e){return r.some(t=>t.isEqual(e))}function iI(r){return typeof r._readUserData=="function"}/**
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
 */var gt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=it.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&Bu(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=Hs(a,t)??void 0),o&&n.set(Ge.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(Kw(n,(a,o)=>[Ge.fromServerFormat(o),a!==void 0?Hs(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function jS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Bu(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function mu(){return new Ho("deleteField")}function aI(r){return new Gt(r)}/**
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
 */function K(r){let e;return r instanceof Tn?r:(e=Bu(r)?JS(r):r instanceof Array?zS(r):oI(r,void 0),e)}function xf(r){if(r instanceof Tn)return r;if(r instanceof Gt)return qo(r);if(Array.isArray(r))return qo(aI(r));throw new Error("Unsupported value: "+typeof r)}function Dh(r){return tD(r)?$c(r):K(r)}var Tn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new F("add",[this,K(e)],"add")}asBoolean(){if(this instanceof br)return this;if(this instanceof qs)return new Nl(this);if(this instanceof Yn)return new kd(this);if(this instanceof F)return new Pl(this);throw new q("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new F("subtract",[this,K(e)],"subtract")}multiply(e){return new F("multiply",[this,K(e)],"multiply")}divide(e){return new F("divide",[this,K(e)],"divide")}mod(e){return new F("mod",[this,K(e)],"mod")}equal(e){return new F("equal",[this,K(e)],"equal").asBoolean()}notEqual(e){return new F("not_equal",[this,K(e)],"notEqual").asBoolean()}lessThan(e){return new F("less_than",[this,K(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new F("less_than_or_equal",[this,K(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new F("greater_than",[this,K(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new F("greater_than_or_equal",[this,K(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>K(s));return new F("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new F("array_contains",[this,K(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new _s(e.map(K),"arrayContainsAll"):e;return new F("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new _s(e.map(K),"arrayContainsAny"):e;return new F("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new F("array_reverse",[this])}arrayLength(){return new F("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new _s(e.map(K),"equalAny"):e;return new F("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new _s(e.map(K),"notEqualAny"):e;return new F("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new F("exists",[this],"exists").asBoolean()}charLength(){return new F("char_length",[this],"charLength")}like(e){return new F("like",[this,K(e)],"like").asBoolean()}regexContains(e){return new F("regex_contains",[this,K(e)],"regexContains").asBoolean()}regexFind(e){return new F("regex_find",[this,K(e)],"regexFind")}regexFindAll(e){return new F("regex_find_all",[this,K(e)],"regexFindAll")}regexMatch(e){return new F("regex_match",[this,K(e)],"regexMatch").asBoolean()}stringContains(e){return new F("string_contains",[this,K(e)],"stringContains").asBoolean()}startsWith(e){return new F("starts_with",[this,K(e)],"startsWith").asBoolean()}endsWith(e){return new F("ends_with",[this,K(e)],"endsWith").asBoolean()}toLower(){return new F("to_lower",[this],"toLower")}toUpper(){return new F("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(K(e)),new F("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(K(e)),new F("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(K(e)),new F("rtrim",t,"rtrim")}type(){return new F("type",[this])}isType(e){return new F("is_type",[this,qo(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(K);return new F("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new F("string_index_of",[this,K(e)],"stringIndexOf")}stringRepeat(e){return new F("string_repeat",[this,K(e)],"stringRepeat")}stringReplaceAll(e,t){return new F("string_replace_all",[this,K(e),K(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new F("string_replace_one",[this,K(e),K(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(K);return new F("concat",[this,...n],"concat")}reverse(){return new F("reverse",[this],"reverse")}arrayFilter(e,t){return new F("array_filter",[this,K(e),t],"arrayFilter")}arrayTransform(e,t){return new F("array_transform",[this,K(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new F("array_transform",[this,K(e),K(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,K(e)];return t!==void 0&&n.push(K(t)),new F("array_slice",n,"arraySlice")}arrayFirst(){return new F("array_first",[this],"arrayFirst")}arrayFirstN(e){return new F("array_first_n",[this,K(e)],"arrayFirstN")}arrayLast(){return new F("array_last",[this],"arrayLast")}arrayLastN(e){return new F("array_last_n",[this,K(e)],"arrayLastN")}arrayMaximum(){return new F("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new F("maximum_n",[this,K(e)],"arrayMaximumN")}arrayMinimum(){return new F("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new F("minimum_n",[this,K(e)],"arrayMinimumN")}arrayIndexOf(e){return new F("array_index_of",[this,K(e),K("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new F("array_index_of",[this,K(e),K("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new F("array_index_of_all",[this,K(e)],"arrayIndexOfAll")}byteLength(){return new F("byte_length",[this],"byteLength")}ceil(){return new F("ceil",[this])}floor(){return new F("floor",[this])}abs(){return new F("abs",[this])}exp(){return new F("exp",[this])}mapGet(e){return new F("map_get",[this,qo(e)],"mapGet")}mapSet(e,t,...n){let s=[this,K(e),K(t),...n.map(K)];return new F("map_set",s,"mapSet")}mapKeys(){return new F("map_keys",[this],"mapKeys")}mapValues(){return new F("map_values",[this],"mapValues")}mapEntries(){return new F("map_entries",[this],"mapEntries")}getField(e){return new F("get_field",[this,K(e)],"get_field")}count(){return xt._create("count",[this],"count")}sum(){return xt._create("sum",[this],"sum")}average(){return xt._create("average",[this],"average")}minimum(){return xt._create("minimum",[this],"minimum")}maximum(){return xt._create("maximum",[this],"maximum")}first(){return xt._create("first",[this],"first")}last(){return xt._create("last",[this],"last")}arrayAgg(){return xt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return xt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return xt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new F("maximum",[this,...n.map(K)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new F("minimum",[this,...n.map(K)],"minimum")}vectorLength(){return new F("vector_length",[this],"vectorLength")}cosineDistance(e){return new F("cosine_distance",[this,xf(e)],"cosineDistance")}dotProduct(e){return new F("dot_product",[this,xf(e)],"dotProduct")}euclideanDistance(e){return new F("euclidean_distance",[this,xf(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new F("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new F("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new F("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new F("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new F("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new F("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new F("timestamp_add",[this,K(e),K(t)],"timestampAdd")}timestampSubtract(e,t){return new F("timestamp_subtract",[this,K(e),K(t)],"timestampSubtract")}timestampDiff(e,t){return new F("timestamp_diff",[this,Dh(e),K(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new F("timestamp_extract",n,"timestampExtract")}documentId(){return new F("document_id",[this],"documentId")}parent(){return new F("parent",[this],"parent")}substring(e,t){let n=K(e);return new F("substring",t===void 0?[this,n]:[this,n,K(t)],"substring")}arrayGet(e){return new F("array_get",[this,K(e)],"arrayGet")}isError(){return new F("is_error",[this],"isError").asBoolean()}ifError(e){let t=new F("if_error",[this,K(e)],"ifError");return e instanceof br?t.asBoolean():t}isAbsent(){return new F("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new F("map_remove",[this,K(e)],"mapRemove")}mapMerge(e,...t){let n=K(e),s=t.map(K);return new F("map_merge",[this,n,...s],"mapMerge")}pow(e){return new F("pow",[this,K(e)])}trunc(e){return e===void 0?new F("trunc",[this]):new F("trunc",[this,K(e)],"trunc")}round(e){return e===void 0?new F("round",[this]):new F("round",[this,K(e)],"round")}collectionId(){return new F("collection_id",[this])}length(){return new F("length",[this])}ln(){return new F("ln",[this])}sqrt(){return new F("sqrt",[this])}stringReverse(){return new F("string_reverse",[this])}ifAbsent(e){return new F("if_absent",[this,K(e)],"ifAbsent")}ifNull(e){return new F("if_null",[this,K(e)],"ifNull")}coalesce(e,...t){return new F("coalesce",[this,K(e),...t.map(K)],"coalesce")}join(e){return new F("join",[this,K(e)],"join")}log10(){return new F("log10",[this])}arraySum(){return new F("sum",[this])}split(e){return new F("split",[this,K(e)])}timestampTruncate(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new F("timestamp_trunc",n)}ascending(){return WS(this)}descending(){return QS(this)}as(e){return new xd(this,e,"as")}},xt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new Od(this,e,"as")}over(e){return new Ld(this.name,this.params,new Fd(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},Od=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},xd=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},_s=class extends Tn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Yn=class extends Tn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new F("geo_distance",[this,K(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function $c(r){return KS(r,"field")}function KS(r,e){return new Yn(typeof r=="string"?Cn===r?KD()._internalPath:Ar("field",r):r._internalPath,e)}var qs=class r extends Tn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return j(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,jS(this._protoValue)||(this._protoValue=Hs(this.value,e))}};function qo(r,e){return oI(r,"constant")}function oI(r,e){let t=new qs(r,e);return typeof r=="boolean"?new Nl(t):t}var F=class extends Tn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new gt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},br=class r extends Tn{get _methodName(){return this._expr._methodName}countIf(){return xt._create("count_if",[this],"countIf")}not(){return new F("not",[this],"not").asBoolean()}conditional(e,t){return new F("conditional",[this,e,t],"conditional")}ifError(e){let t=K(e),n=new F("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Pl=class extends br{constructor(e){super(),this._expr=e,this.expressionType="Function"}},Nl=class extends br{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},kd=class extends br{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function JS(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(qo(n)),t.push(K(s))}return new F("map",t,"map")}function zS(r){return(function(t,n){return new F("array",t.map(s=>K(s)),n)})(r,"array")}function WS(r){return new jo(Dh(r),"ascending","ascending")}function QS(r){return new jo(Dh(r),"descending","descending")}var jo=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:gl(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function kf(r){return r instanceof Tn}var Fd=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Dh),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(kf(t.preceding)&&t.preceding._readUserData(e),kf(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=gl(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return _h(e,t);if(tD(t))return gl(t);if(kf(t))return t._toProto(e);throw new q("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},Ld=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Vd(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Vd=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var wt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Ol=class extends wt{get _name(){return"add_fields"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Uo(e,this.fields)]}}_readUserData(e){super._readUserData(e),vr(this.fields,e)}};var xl=class extends wt{get _name(){return"aggregate"}get _optionsUtil(){return new gt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Uo(e,this.accumulators),Uo(e,this.groups)]}}_readUserData(e){super._readUserData(e),vr(this.groups,e),vr(this.accumulators,e)}},kl=class extends wt{get _name(){return"distinct"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Uo(e,this.groups)]}}_readUserData(e){super._readUserData(e),vr(this.groups,e)}},js=class extends wt{get _name(){return"collection"}get _optionsUtil(){return new gt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=$S(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ks=class extends wt{get _name(){return"collection_group"}get _optionsUtil(){return new gt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Zi=class extends wt{get _name(){return"database"}get _optionsUtil(){return new gt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},ea=class extends wt{get _name(){return"documents"}get _optionsUtil(){return new gt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new q(L.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new q(L.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Js=class extends wt{get _name(){return"where"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),vr(this.condition,e)}};var An=class extends wt{get _name(){return"limit"}get _optionsUtil(){return new gt({})}constructor(e,t){j(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[_h(e,this.limit)]}}},Fl=class extends wt{get _name(){return"offset"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[_h(e,this.offset)]}}},Md=class extends wt{get _name(){return"select"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Uo(e,this.selections)]}}_readUserData(e){super._readUserData(e),vr(this.selections,e)}},zt=class extends wt{get _name(){return"sort"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),vr(this.orderings,e)}};var Gd=class r extends wt{get _name(){return"replace_with"}get _optionsUtil(){return new gt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),gl(r.Si)]}}_readUserData(e){super._readUserData(e),vr(this.map,e)}};Gd.Si="full_replace";function $S(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function vr(r,e){return iI(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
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
 */var Ud=class r{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Fi(e,t){let n=this.userDataReader.createContext(3,e);return iI(t)?t._readUserData(n):Array.isArray(t)?t.forEach(s=>s._readUserData(n)):t.forEach(s=>s._readUserData(n)),t}where(e){let t=this.stages.map(n=>n);return this.Fi("where",e),t.push(new Js(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(n=>n);return t.push(new An(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let n=this.stages.map(s=>s);return"orderings"in e?n.push(new zt(this.Fi("sort",e.orderings),{})):n.push(new zt(this.Fi("sort",[e,...t]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var et=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return Cu(this)}getPipelineCollectionGroup(){return dm(this)}getPipelineCollectionId(){return uI(this)}getPipelineDocuments(){return Ll(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==kl.name&&s._name!==xl.name||(n="keyless"),s._name===Md.name&&n==="exact"&&(n="augmented"),s._name===Ol.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return jn(this)}};function jn(r){let e=r.stages[0];return e instanceof js||e instanceof Ks||e instanceof Zi||e instanceof ea?e._name:"unknown"}function Cu(r){if(jn(r)==="collection")return r.stages[0].gi}function dm(r){if(jn(r)==="collection_group")return r.stages[0].collectionId}function uI(r){switch(jn(r)){case"collection":return pe.fromString(Cu(r)).lastSegment();case"collection_group":return dm(r);default:return}}function Ll(r){if(jn(r)==="documents")return r.stages[0].yi}var b=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Wn)}static newValue(e){return Lt(e)?new r("NULL",Wn):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):_n(e)?new r("INT",e):yn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):_r(e)?new r("ARRAY",e):Kf(e)?new r("VECTOR",e):Ds(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function To(r){if(!r.Li())return r.value}function cI(r){return r instanceof br?r._expr:r}function ie(r){if((r=cI(r))instanceof Yn)return new Hd(r);if(r instanceof qs)return new qd(r);if(r instanceof _s)return new jd(r);if(r instanceof F){if(r.name==="add")return new Kd(r);if(r.name==="subtract")return new Jd(r);if(r.name==="multiply")return new zd(r);if(r.name==="divide")return new Wd(r);if(r.name==="mod")return new Qd(r);if(r.name==="and")return new $d(r);if(r.name==="equal")return new cp(r);if(r.name==="not_equal")return new lp(r);if(r.name==="less_than")return new hp(r);if(r.name==="less_than_or_equal")return new Bp(r);if(r.name==="greater_than")return new fp(r);if(r.name==="greater_than_or_equal")return new dp(r);if(r.name==="array_concat")return new pp(r);if(r.name==="array_reverse")return new gp(r);if(r.name==="array_contains")return new mp(r);if(r.name==="array_contains_all")return new Cp(r);if(r.name==="array_contains_any")return new Ep(r);if(r.name==="array_length")return new _p(r);if(r.name==="array_element")return new yp(r);if(r.name==="equal_any")return new Vl(r);if(r.name==="not_equal_any")return new Zd(r);if(r.name==="is_nan")return new ep(r);if(r.name==="is_not_nan")return new tp(r);if(r.name==="is_null")return new np(r);if(r.name==="is_not_null")return new rp(r);if(r.name==="is_error")return new sp(r);if(r.name==="exists")return new ip(r);if(r.name==="not")return new ta(r);if(r.name==="or")return new Yd(r);if(r.name==="xor")return new Xd(r);if(r.name==="conditional")return new ap(r);if(r.name==="maximum")return new op(r);if(r.name==="minimum")return new up(r);if(r.name==="reverse")return new wp(r);if(r.name==="replace_first")return new Dp(r);if(r.name==="replace_all")return new Ip(r);if(r.name==="char_length")return new Tp(r);if(r.name==="byte_length")return new Ap(r);if(r.name==="like")return new bp(r);if(r.name==="regex_contains")return new vp(r);if(r.name==="regex_match")return new Sp(r);if(r.name==="string_contains")return new Rp(r);if(r.name==="starts_with")return new Pp(r);if(r.name==="ends_with")return new Np(r);if(r.name==="to_lower")return new Op(r);if(r.name==="to_upper")return new xp(r);if(r.name==="trim")return new kp(r);if(r.name==="string_concat")return new Fp(r);if(r.name==="map_get")return new Lp(r);if(r.name==="cosine_distance")return new Vp(r);if(r.name==="dot_product")return new Mp(r);if(r.name==="euclidean_distance")return new Gp(r);if(r.name==="vector_length")return new Up(r);if(r.name==="unix_micros_to_timestamp")return new Hp(r);if(r.name==="timestamp_to_unix_micros")return new Kp(r);if(r.name==="unix_millis_to_timestamp")return new qp(r);if(r.name==="timestamp_to_unix_millis")return new Jp(r);if(r.name==="unix_seconds_to_timestamp")return new jp(r);if(r.name==="timestamp_to_unix_seconds")return new zp(r);if(r.name==="timestamp_add")return new Wp(r);if(r.name==="timestamp_subtract")return new Qp(r)}throw new Error(`Unknown Expr : ${r}`)}var Hd=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Cn)return b.newValue({referenceValue:Go(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return b.newValue({timestampValue:Qc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return b.newValue({timestampValue:Qc(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?gh(n)?b.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Qc(i.serializer,se.fromTimestamp(Oi(a)))};if(i.serverTimestampBehavior==="previous"){let o=du(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):b.newValue(n):b.Ni()}},qd=class{constructor(e){this.expr=e}evaluate(e,t){return b.newValue(this.expr._getValue())}},jd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ie(s).evaluate(e,t));return n.some(s=>s.Li())?b.Mi():b.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function ot(r){return yn(r)?Number(r.doubleValue):Number(r.integerValue)}function bn(r){return BigInt(r.integerValue)}var YS=BigInt("0x7fffffffffffffff"),XS=-BigInt("0x8000000000000000"),zs=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length>=2,24778);let n=ie(this.expr.params[0]).evaluate(e,t),s=ie(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=ie(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return b.Mi();if(e.$i()||t.$i())return b.Bi();let n=e.value,s=t.value;if(!yn(n)&&!_n(n)||!yn(s)&&!_n(s))return b.Mi();if(yn(n)||yn(s)){let i=this.ki(n,s);return i?b.newValue(i):b.Mi()}if(_n(n)&&_n(s)){let i=this.Qi(n,s);return i===void 0?b.Mi():typeof i=="number"?b.newValue({doubleValue:i}):i<XS||i>YS?b.Mi():b.newValue({integerValue:`${i}`})}return b.Mi()}};function Xn(r,e){return Ue(r)!==Ue(e)?"TYPE_MISMATCH":nt(r)||nt(e)?"NOT_EQ":Lt(r)&&Lt(e)?"EQ":Lt(r)||Lt(e)?"NULL":_r(r)&&_r(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(Xn(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:X(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):Kf(r)&&Kf(e)||Ds(r)&&Ds(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(Ps(i)!==Ps(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(Xn(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Qt(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Kd=class extends zs{Qi(e,t){return bn(e)+bn(t)}ki(e,t){return{doubleValue:ot(e)+ot(t)}}},Jd=class extends zs{constructor(e){super(e),this.expr=e}Qi(e,t){return bn(e)-bn(t)}ki(e,t){return{doubleValue:ot(e)-ot(t)}}},zd=class extends zs{constructor(e){super(e),this.expr=e}Qi(e,t){return bn(e)*bn(t)}ki(e,t){return{doubleValue:ot(e)*ot(t)}}},Wd=class extends zs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=bn(t);if(n!==BigInt(0))return bn(e)/n}ki(e,t){let n=ot(t);return n===0?{doubleValue:xi(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ot(e)/n}}},Qd=class extends zs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=bn(t);if(n!==BigInt(0))return bn(e)%n}ki(e,t){let n=ot(t);if(n!==0)return{doubleValue:ot(e)%n}}},$d=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return b.newValue(tt);break;case"NULL":s=!0;break;default:n=!0}}return n?b.Mi():s?b.Bi():b.newValue(St)}},ta=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,9634);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return b.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return b.Bi();default:return b.Mi()}}},Yd=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return b.newValue(St);break;case"NULL":s=!0;break;default:n=!0}}return n?b.Mi():s?b.Bi():b.newValue(tt)}},Xd=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return b.Mi()}}return s?b.Bi():b.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Vl=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,55094);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();for(let a of i.value?.arrayValue?.values??[])switch(Lt(s.value)&&Lt(a)?"EQ":Xn(s.value,a)){case"EQ":return b.newValue(St);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:X(44608,{value:s.value,candidate:a})}return n?b.Bi():b.newValue(tt)}},Zd=class{constructor(e){this.expr=e}evaluate(e,t){return new ta(new F("not",[new F("equal_any",this.expr.params)])).evaluate(e,t)}},ep=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,23322);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return b.newValue(tt);case"DOUBLE":return b.newValue({booleanValue:isNaN(ot(n.value))});case"NULL":return b.Bi();default:return b.Mi()}}},tp=class{constructor(e){this.expr=e}evaluate(e,t){return j(this.expr.params.length===1,50406),new ta(new F("not",[new F("is_nan",this.expr.params)])).evaluate(e,t)}},np=class{constructor(e){this.expr=e}evaluate(e,t){switch(j(this.expr.params.length===1,23123),ie(this.expr.params[0]).evaluate(e,t).type){case"NULL":return b.newValue(St);case"UNSET":case"ERROR":return b.Mi();default:return b.newValue(tt)}}},rp=class{constructor(e){this.expr=e}evaluate(e,t){return j(this.expr.params.length===1,23167),new ta(new F("not",[new F("is_null",this.expr.params)])).evaluate(e,t)}},sp=class{constructor(e){this.expr=e}evaluate(e,t){return j(this.expr.params.length===1,5228),ie(this.expr.params[0]).evaluate(e,t).type==="ERROR"?b.newValue(St):b.newValue(tt)}},ip=class{constructor(e){this.expr=e}evaluate(e,t){switch(j(this.expr.params.length===1,6877),ie(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return b.Mi();case"UNSET":return b.newValue(tt);default:return b.newValue(St)}}},ap=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===3,11706);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ie(this.expr.params[1]).evaluate(e,t):ie(this.expr.params[2]).evaluate(e,t);case"NULL":return ie(this.expr.params[2]).evaluate(e,t);default:return b.Mi()}}},op=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ie(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||dt(i.value,s.value)>0?i:s}return s===void 0?b.Bi():s}},up=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ie(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||dt(i.value,s.value)<0?i:s}return s===void 0?b.Bi():s}},Sr=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return b.Mi()}let s=ie(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return b.Mi()}return this.Wi(n,s)}},cp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return b.newValue(St);if(e.$i()||t.$i()||nt(e.value)||nt(t.value)||Ue(e.value)!==Ue(t.value))return b.newValue(tt);switch(Xn(e.value,t.value)){case"EQ":return b.newValue(St);case"NOT_EQ":return b.newValue(tt);case"NULL":return b.Bi();default:X(44615,{left:e,right:t})}}},lp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(Xn(e.value,t.value)){case"EQ":return b.newValue(tt);case"NOT_EQ":case"TYPE_MISMATCH":return b.newValue(St);case"NULL":return b.Bi();default:X(44614,{left:e,right:t})}}},hp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||nt(e.value)||nt(t.value)?b.newValue(tt):b.newValue({booleanValue:dt(e.value,t.value)<0})}},Bp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||nt(e.value)||nt(t.value)?b.newValue(tt):Xn(e.value,t.value)==="EQ"?b.newValue(St):b.newValue({booleanValue:dt(e.value,t.value)<0})}},fp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||nt(e.value)||nt(t.value)?b.newValue(tt):b.newValue({booleanValue:dt(e.value,t.value)>0})}},dp=class extends Sr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||nt(e.value)||nt(t.value)?b.newValue(tt):Xn(e.value,t.value)==="EQ"?b.newValue(St):b.newValue({booleanValue:dt(e.value,t.value)>0})}},pp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},gp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,216);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return b.newValue({arrayValue:{values:[...s].reverse()}})}default:return b.Mi()}}},mp=class{constructor(e){this.expr=e}evaluate(e,t){return j(this.expr.params.length===2,52884),new Vl(new F("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Cp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,1392);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(Lt(c)&&Lt(h)?"EQ":Xn(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:X(44613,{value:h,search:c})}if(l)break}if(!l)return b.newValue(tt)}return b.newValue(St)}},Ep=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,2680);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(Lt(c)&&Lt(l)?"EQ":Xn(c,l)){case"EQ":return b.newValue(St);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:X(60403,{value:c,search:l})}return n?b.Bi():b.newValue(tt)}},_p=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,38605);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":return b.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return b.Mi()}}},yp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},wp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,1508);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=we.fromBase64String(s).toUint8Array();return i.reverse(),b.newValue({bytesValue:we.fromUint8Array(i).toBase64()})}return b.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return b.newValue({stringValue:a.join("")})}default:return b.Mi()}}},Dp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Ip=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Tp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,19400);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?b.Mi():b.newValue({integerValue:s})}default:return b.Mi()}}},Ap=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,8486);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?b.newValue({integerValue:we.fromBase64String(s).toUint8Array().length}):b.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?b.Mi():b.newValue({integerValue:s})}case"NULL":return b.Bi();default:return b.Mi()}}},Rr=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}return n?b.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},bp=class extends Rr{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=Vc.compile(n);return b.newValue({booleanValue:s.matches(e)})}catch(n){return Wt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),b.Mi()}}},vp=class extends Rr{Gi(e,t){try{let n=Vc.compile(t);return b.newValue({booleanValue:n.test(e)})}catch{return Wt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),b.Mi()}}},Sp=class extends Rr{Gi(e,t){try{return b.newValue({booleanValue:Vc.compile(t).matches(e)})}catch{return Wt(`Invalid regex pattern found in regex_match: ${t}, returning error`),b.Mi()}}},Rp=class extends Rr{Gi(e,t){return b.newValue({booleanValue:e.includes(t)})}},Pp=class extends Rr{Gi(e,t){return b.newValue({booleanValue:e.startsWith(t)})}},Np=class extends Rr{Gi(e,t){return b.newValue({booleanValue:e.endsWith(t)})}},Op=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,29079);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return b.Bi();default:return b.Mi()}}},xp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,60487);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return b.Bi();default:return b.Mi()}}},kp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,28544);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return b.Bi();default:return b.Mi()}}},Fp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ie(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return b.Mi()}return i?b.Bi():b.newValue({stringValue:s})}},Lp=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,4483);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return b.Ni();case"MAP":break;default:return b.Mi()}let s=ie(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return b.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?b.Ni():b.newValue(i)}},Ko=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=Jf(s.value),o=Jf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return b.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?b.Mi():b.newValue({doubleValue:c})}},Vp=class extends Ko{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!Qn(n[l])||!Qn(s[l]))return;let h=ot(n[l]),f=ot(s[l]);i+=h*f,a+=h*h,o+=f*f}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},Mp=class extends Ko{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Qn(n[a])||!Qn(s[a]))return;i+=ot(n[a])*ot(s[a])}return i}},Gp=class extends Ko{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Qn(n[a])||!Qn(s[a]))return;let o=ot(n[a]),c=ot(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},Up=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,39044);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Jf(n.value);return b.newValue({integerValue:s?.values?.length??0})}case"NULL":return b.Bi();default:return b.Mi()}}},Jo=BigInt(-62135596800),zo=BigInt(253402300799),Ml=BigInt(1e3),pr=BigInt(1e6),ZS=Jo*Ml,eR=zo*Ml+BigInt(999),tR=Jo*pr,nR=zo*pr+BigInt(999999);function pm(r){return r>=tR&&r<=nR}function lI(r){return r>=Jo&&r<=zo}function Wo(r,e){let t=BigInt(r);return!(t<Jo||t>zo)&&!(e<0||e>=1e9)&&(t!==Jo||e===0)&&!(t===zo&&e>999999999)}function hI(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function gm(r){return BigInt(r.seconds)*pr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Qo=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return b.Bi();default:return b.Mi()}}},Hp=class extends Qo{toTimestamp(e){if(!pm(e))return b.Mi();let t=Number(e/pr),n=Number(e%pr*BigInt(1e3)),s=hI(t,n);return t=s.seconds,n=s.nanos,Wo(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}},qp=class extends Qo{toTimestamp(e){if(!(function(a){return a>=ZS&&a<=eR})(e))return b.Mi();let t=Number(e/Ml),n=Number(e%Ml*BigInt(1e6)),s=hI(t,n);return t=s.seconds,n=s.nanos,Wo(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}},jp=class extends Qo{toTimestamp(e){if(!lI(e))return b.Mi();let t=Number(e);return b.newValue({timestampValue:{seconds:t,nanos:0}})}},$o=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return b.Bi();default:return b.Mi()}let s=am(n.value.timestampValue);return Wo(s.seconds,s.nanoseconds)?this.zi(s):b.Mi()}},Kp=class extends $o{zi(e){let t=gm(e);return pm(t)?b.newValue({integerValue:`${t.toString()}`}):b.Mi()}},Jp=class extends $o{zi(e){let t=gm(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?b.newValue({integerValue:n.toString()}):b.newValue({integerValue:(n-BigInt(1)).toString()})}},zp=class extends $o{zi(e){let t=BigInt(e.seconds);return lI(t)?b.newValue({integerValue:t.toString()}):b.Mi()}},Gl=class{constructor(e){this.expr=e}evaluate(e,t){j(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(z){switch(z){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return b.Mi();break;case"NULL":n=!0;break;default:return b.Mi()}let o=ie(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return b.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return b.Mi()}catch(U){return Wt(`Error during timestamp arithmetic: ${U}`),b.Mi()}let h=am(s.value.timestampValue);if(!Wo(h.seconds,h.nanoseconds))return b.Mi();let f=gm(h),p=this.Ji(f,l);if(!pm(p))return b.Mi();let C=Number(p/pr),g=p%pr,S=Number((g<0?g+pr:g)*BigInt(1e3)),O=g<0?C-1:C;return Wo(O,S)?b.newValue({timestampValue:{seconds:O,nanos:S}}):b.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Wp=class extends Gl{Ji(e,t){return e+t}},Qp=class extends Gl{Ji(e,t){return e-t}};/**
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
 */function Yo(r){if((r=cI(r))instanceof Yn)return`fld(${r.fieldName})`;if(r instanceof qs)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof je?`ref(${t.path})`:t instanceof Gt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof F)return`fn(${r.name},[${r.params.map(Yo).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Yo).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function rR(r){if(r instanceof Ol)return`${r._name}(${Uc(r.fields)})`;if(r instanceof xl){let e=`${r._name}(${Uc(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Uc(r.groups)})`),e}if(r instanceof kl)return`${r._name}(${Uc(r.groups)})`;if(r instanceof js)return`${r._name}(${r.gi})`;if(r instanceof Ks)return`${r._name}(${r.collectionId})`;if(r instanceof Zi)return`${r._name}()`;if(r instanceof ea)return`${r._name}(${r.yi.sort()})`;if(r instanceof Js)return`${r._name}(${Yo(r.condition)})`;if(r instanceof An)return`${r._name}(${r.limit})`;if(r instanceof zt)return`${r._name}(${(function(t){return t.map(n=>`${Yo(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Uc(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Yo(t)}`).join(",")}`}function Kn(r){return r.stages.map(e=>rR(e)).join("|")}function BI(r,e){return Kn(r)===Kn(e)}function Ne(r){return r instanceof et}function Bw(r){return Ne(r)?Kn(r):Do(r)}function fI(r){return Ne(r)?Kn(r):(function(t){return`${cl(Vt(t))}|lt:${t.limitType}`})(r)}function Ih(r,e){return r instanceof et&&e instanceof et?BI(r,e):!(r instanceof et&&!(e instanceof et)||!(r instanceof et)&&e instanceof et)&&pS(r,e)}function Th(r){return Mn(r)?Kn(r):cl(r)}function mm(r,e){return r instanceof et&&e instanceof et?BI(r,e):!(r instanceof et&&!(e instanceof et)||!(r instanceof et)&&e instanceof et)&&nm(r,e)}function sR(r,e){let t=(function(s){let i=!1,a=[];for(let o of s)if(o instanceof zt)if(i=!0,o.orderings.some(c=>c.expr instanceof Yn&&c.expr.fieldName===Cn))a.push(o);else{let c=o.orderings.map(l=>l);c.push($c(Cn).ascending()),a.push(new zt(c,{}))}else o instanceof An&&(i||(a.push(new zt([$c(Cn).ascending()],{})),i=!0)),a.push(o);return i||a.push(new zt([$c(Cn).ascending()],{})),a})(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(n))}return new et(r.userDataReader.serializer,t,e)}/**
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
 */var Xo=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&lS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=wo(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=wo(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=ND();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=CD(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(se.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ue())}isEqual(e){return this.batchId===e.batchId&&Ni(this.mutations,e.mutations,(t,n)=>Jy(t,n))&&Ni(this.baseMutations,e.baseMutations,(t,n)=>Jy(t,n))}},$p=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){j(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return ES})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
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
 */var Ul="";function ft(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=fw(e)),e=iR(r.get(t),e);return fw(e)}function iR(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case Ul:t+="";break;default:t+=i}}return t}function fw(r){return r+Ul+""}function wn(r){let e=r.length;if(j(e>=2,64408,{path:r}),e===2)return j(r.charAt(0)===Ul&&r.charAt(1)==="",56145,{path:r}),pe.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(Ul,i);switch((a<0||a>t)&&X(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:X(61167,{path:r})}i=a+2}return new pe(n)}/**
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
 */var Bs="remoteDocuments",Eu="owner",pi="owner",Zo="mutationQueues",aR="userId",sn="mutations",dw="batchId",ys="userMutationsIndex",pw=["userId","batchId"];/**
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
 */function Yc(r,e){return[r,ft(e)]}function dI(r,e,t){return[r,ft(e),t]}var oR={},na="documentMutations",Hl="remoteDocumentsV14",uR=["prefixPath","collectionGroup","readTime","documentId"],Xc="documentKeyIndex",cR=["prefixPath","collectionGroup","documentId"],pI="collectionGroupIndex",lR=["collectionGroup","readTime","prefixPath","documentId"],eu="remoteDocumentGlobal",Yp="remoteDocumentGlobalKey",ra="targets",gI="queryTargetsIndex",hR=["canonicalId","targetId"],sa="targetDocuments",BR=["targetId","path"],Cm="documentTargetsIndex",fR=["path","targetId"],ql="targetGlobalKey",vs="targetGlobal",tu="collectionParents",dR=["collectionId","parent"],ia="clientMetadata",pR="clientId",Ah="bundles",gR="bundleId",bh="namedQueries",mR="name",Em="indexConfiguration",CR="indexId",Xp="collectionGroupIndex",ER="collectionGroup",Ao="indexState",_R=["indexId","uid"],mI="sequenceNumberIndex",yR=["uid","sequenceNumber"],bo="indexEntries",wR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],CI="documentKeyIndex",DR=["indexId","uid","orderedDocumentKey"],vh="documentOverlays",IR=["userId","collectionPath","documentId"],Zp="collectionPathOverlayIndex",TR=["userId","collectionPath","largestBatchId"],EI="collectionGroupOverlayIndex",AR=["userId","collectionGroup","largestBatchId"],_m="globals",bR="name",_I=[Zo,sn,na,Bs,ra,Eu,vs,sa,ia,eu,tu,Ah,bh],vR=[..._I,vh],yI=[Zo,sn,na,Hl,ra,Eu,vs,sa,ia,eu,tu,Ah,bh,vh],wI=yI,ym=[...wI,Em,Ao,bo],SR=ym,DI=[...ym,_m],RR=DI;/**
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
 */function II(r,e,t){let n=r.store(sn),s=r.store(na),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,f,p)=>(o++,p.delete()));i.push(c.next(()=>{j(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let f=dI(e,h.key.path,t.batchId);i.push(s.delete(f)),l.push(h.key)}return P.waitFor(i).next(()=>l)}function jl(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw X(14731);e=r.noDocument}return JSON.stringify(e).length}/**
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
 */var nu=class extends Tl{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function Ke(r,e){let t=te(r);return Tr.Kr(t.Xi,e)}/**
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
 */var ru=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Ws=class r{constructor(e,t,n,s,i=se.min(),a=se.min(),o=we.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var Kl=class{constructor(e){this.es=e}};function PR(r,e){let t;if(e.document)t=vS(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=$.fromSegments(e.noDocument.path),s=$s(e.noDocument.readTime);t=at.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return X(56709);{let n=$.fromSegments(e.unknownDocument.path),s=$s(e.unknownDocument.version);t=at.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new Te(s[0],s[1]);return se.fromTimestamp(i)})(e.readTime)),t}function gw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Jl(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:Go(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Ts(i,a.version.toTimestamp()),createTime:Ts(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Qs(e.version)};else{if(!e.isUnknownDocument())return X(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Qs(e.version)}}return n}function Jl(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Qs(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function $s(r){let e=new Te(r.seconds,r.nanoseconds);return se.fromTimestamp(e)}function ps(r,e){let t=(e.baseMutations||[]).map(i=>dd(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>dd(r.es,i)),s=Te.fromMillis(e.localWriteTimeMs);return new Xo(e.batchId,s,t,n)}function _o(r,e){let t=$s(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?$s(e.lastLimboFreeSnapshotVersion):se.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;j((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(NR);return new et(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return j(o===1,1966,{count:o}),Vt(Ba(kD(a.documents[0])))})(e.query):(function(a){return Vt(MD(a))})(e.query),new Ws(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,we.fromBase64String(e.resumeToken))}function TI(r,e){let t=Qs(e.snapshotVersion),n=Qs(e.lastLimboFreeSnapshotVersion),s;s=Mn(e.target)?GD(r.es,e.target):rm(e.target)?LD(r.es,e.target):VD(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Th(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function AI(r){let e=MD({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?hl(e,e.limit,"L"):e}function Hc(r,e){return new ru(e.largestBatchId,dd(r.es,e.overlayMutation))}function mw(r,e){let t=e.path.lastSegment();return[r,ft(e.path.popLast()),t]}function Cw(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Qs(n.readTime),documentKey:ft(n.documentKey.path),largestBatchId:n.largestBatchId}}function NR(r){switch(r.name){case"collection":return new js(r.args[0].referenceValue,{});case"collection_group":return new Ks(r.args[1].stringValue,{});case"database":return new Zi({});case"documents":return new ea(r.args.map(e=>e.referenceValue),{});case"where":return new Js(eg(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new An(typeof e=="number"?e:Number(e),{})}case"sort":return new zt(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new jo(eg(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function eg(r){return r.fieldReferenceValue?new Yn(Ar("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new F(t.functionValue.name,t.functionValue.args?.map(eg)||[])})(r):qs._fromProto(r)}var zl=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){j(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return cr(e).oi({index:ys,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=Ti(e),a=cr(e);return a.add({}).next(o=>{j(typeof o=="number",49019);let c=new Xo(o,t,n,s),l=(function(C,g,S){let O=S.baseMutations.map(z=>pl(C.es,z)),U=S.mutations.map(z=>pl(C.es,z));return{userId:g,batchId:S.batchId,localWriteTimeMs:S.localWriteTime.toMillis(),baseMutations:O,mutations:U}})(this.serializer,this.userId,c),h=[],f=new _e((p,C)=>ae(p.canonicalString(),C.canonicalString()));for(let p of s){let C=dI(this.userId,p.key.path,o);f=f.add(p.key.path.popLast()),h.push(a.put(l)),h.push(i.put(C,oR))}return f.forEach(p=>{h.push(this.indexManager.addToCollectionParentIndex(e,p))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),P.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return cr(e).get(t).next(n=>n?(j(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),ps(this.serializer,n)):null)}rs(e,t){return this.ts[t]?P.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return cr(e).oi({index:ys,range:s},(a,o,c)=>{o.userId===this.userId&&(j(o.batchId>=n,47524,{ss:n}),i=ps(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=ws;return cr(e).oi({index:ys,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,ws],[this.userId,Number.POSITIVE_INFINITY]);return cr(e).ni(ys,t).next(n=>n.map(s=>ps(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Yc(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return Ti(e).oi({range:s},(a,o,c)=>{let[l,h,f]=a,p=wn(h);if(l===this.userId&&t.path.isEqual(p))return cr(e).get(f).next(C=>{if(!C)throw X(61480,{_s:a,batchId:f});j(C.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:C.userId,batchId:f}),i.push(ps(this.serializer,C))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new _e(ae),s=[];return t.forEach(i=>{let a=Yc(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=Ti(e).oi({range:o},(l,h,f)=>{let[p,C,g]=l,S=wn(C);p===this.userId&&i.path.isEqual(S)?n=n.add(g):f.done()});s.push(c)}),P.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Yc(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new _e(ae);return Ti(e).oi({range:a},(c,l,h)=>{let[f,p,C]=c,g=wn(p);f===this.userId&&n.isPrefixOf(g)?g.length===s&&(o=o.add(C)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(cr(e).get(i).next(a=>{if(a===null)throw X(35274,{batchId:i});j(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(ps(this.serializer,a))}))}),P.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return II(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),P.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return P.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return Ti(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=wn(i[1]);s.push(c)}else o.done()}).next(()=>{j(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return bI(e,this.userId,t)}Es(e){return vI(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:ws,lastStreamToken:""})}};function bI(r,e,t){let n=Yc(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return Ti(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,f,p]=o;h===e&&f===s&&(a=!0),l.done()}).next(()=>a)}function cr(r){return Ke(r,sn)}function Ti(r){return Ke(r,na)}function vI(r){return Ke(r,Zo)}/**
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
 */var tg=class{getBundleMetadata(e,t){return Ew(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:$s(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Ew(e).put((function(s){return{bundleId:s.id,createTime:Qs(yt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return _w(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:AI(i.bundledQuery),readTime:$s(i.readTime)}})(n)})}saveNamedQuery(e,t){return _w(e).put((function(s){return{name:s.name,readTime:Qs(yt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Ew(r){return Ke(r,Ah)}function _w(r){return Ke(r,bh)}/**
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
 */var Wl=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return gi(e).get(mw(this.userId,t)).next(n=>n?Hc(this.serializer,n):null)}getOverlays(e,t){let n=Jt();return P.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=Jt();return gi(e).oi((s,i)=>{let a=Hc(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new ru(t,a);s.push(this.hs(e,o))}),P.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(ft(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(gi(e).si(Zp,o))}),P.waitFor(i)}getOverlaysForCollection(e,t,n){let s=Jt(),i=ft(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return gi(e).ni(Zp,a).next(o=>{for(let c of o){let l=Hc(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=Jt(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return gi(e).oi({index:EI,range:o},(c,l,h)=>{let f=Hc(this.serializer,l);i.size()<s||f.largestBatchId===a?(i.set(f.getKey(),f),a=f.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return gi(e).put((function(s,i,a){let[o,c,l]=mw(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:pl(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function gi(r){return Ke(r,vh)}/**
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
 */var ng=class{Ts(e){return Ke(e,_m)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?we.fromUint8Array(n):we.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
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
 */var Gn=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ae(e.integerValue));else if("doubleValue"in e){let n=Ae(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(an(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=gu(e);if(n===re.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===re.ge)this.Ss(e.mapValue,t);else if(n===re.me)this.As(t,999);else if(n===re.fe)this.As(t,7);else if(n===re.de){let s=e.mapValue?.fields,i=s?.[Li],a=i?.bytesValue,o=an(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(we.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===re.Pe)this.vs(e.mapValue,t);else if(n===re.Ve)this.Ds(e.mapValue,t);else if(n===re.Ie)this.Cs(e.mapValue,t);else if(n===re.Re)this.Fs(e.mapValue,t);else if(n===re.Ae){let s=parseFloat(e.mapValue.fields[zn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):X(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),xi(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ae(e.fields[Lr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Jn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=Ns,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ae(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);$.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[Un].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[Os]?.stringValue||"";t.ys(an(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Li]?.bytesValue||"";t.ys(an(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[En]?.mapValue?.fields||{};s&&(t.Ls(s[ki]?.stringValue||""),t.Ls(s[Fi]?.stringValue||"")),this.gs(t)}};Gn.$s=new Gn;/**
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
 */var mi=255;function OR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function yw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=OR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var rg=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=yw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=yw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(mi),this.Xs(255)}e_(){this.t_(mi),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===mi?(this.Xs(mi),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===mi?(this.t_(mi),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},sg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},ig=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},gs=class{constructor(){this.r_=new rg,this.ascending=new sg(this.r_),this.descending=new ig(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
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
 */var ms=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Zc(this.o_),directionalValue:Zc(this.a_),orderedDocumentKey:Zc(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function lr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=ww(r.o_,e.o_),t!==0?t:(t=ww(r.a_,e.a_),t!==0?t:$.comparator(r.__,e.__)))}function ww(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Zc(r){return gB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function Dw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Ql=class{constructor(e){this.E_=new _e((t,n)=>Ge.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(j(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=rd(e);if(t!==void 0&&!this.R_(t))return!1;let n=hs(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new _e(Ge.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new Is(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new Is(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new Is(n.field,n.dir==="asc"?0:1)));return new Ms(Ms.UNKNOWN_ID,this.collectionId,t,qi.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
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
 */function SI(r){if(j(r instanceof de||r instanceof Ee,20012),r instanceof de){if(r instanceof ul){let t=r.value.arrayValue?.values?.map(n=>de.create(r.field,"==",n))||[];return Ee.create(t,"or")}return r}let e=r.filters.map(t=>SI(t));return Ee.create(e,r.op)}function xR(r){if(r.getFilters().length===0)return[];let e=ug(SI(r));return j(RI(e),7391),ag(e)||og(e)?[e]:e.getFilters()}function ag(r){return r instanceof de}function og(r){return r instanceof Ee&&em(r)}function RI(r){return ag(r)||og(r)||(function(t){if(t instanceof Ee&&Qf(t)){for(let n of t.getFilters())if(!ag(n)&&!og(n))return!1;return!0}return!1})(r)}function ug(r){if(j(r instanceof de||r instanceof Ee,34018),r instanceof de)return r;if(r.filters.length===1)return ug(r.filters[0]);let e=r.filters.map(n=>ug(n)),t=Ee.create(e,r.op);return t=$l(t),RI(t)?t:(j(t instanceof Ee,64498),j(Ui(t),40251),j(t.filters.length>1,57927),t.filters.reduce((n,s)=>wm(n,s)))}function wm(r,e){let t;return j(r instanceof de||r instanceof Ee,38388),j(e instanceof de||e instanceof Ee,25473),t=r instanceof de?e instanceof de?(function(s,i){return Ee.create([s,i],"and")})(r,e):Iw(r,e):e instanceof de?Iw(e,r):(function(s,i){if(j(s.filters.length>0&&i.filters.length>0,48005),Ui(s)&&Ui(i))return wD(s,i.getFilters());let a=Qf(s)?s:i,o=Qf(s)?i:s,c=a.filters.map(l=>wm(l,o));return Ee.create(c,"or")})(r,e),$l(t)}function Iw(r,e){if(Ui(e))return wD(e,r.getFilters());{let t=e.filters.map(n=>wm(r,n));return Ee.create(t,"or")}}function $l(r){if(j(r instanceof de||r instanceof Ee,11850),r instanceof de)return r;let e=r.getFilters();if(e.length===1)return $l(e[0]);if(_D(r))return r;let t=e.map(s=>$l(s)),n=[];return t.forEach(s=>{s instanceof de?n.push(s):s instanceof Ee&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Ee.create(n,r.op)}/**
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
 */var cg=class{constructor(){this.f_=new su}addToCollectionParentIndex(e,t){return this.f_.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(Yt.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(Yt.min())}updateCollectionGroup(e,t,n){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}},su=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new _e(pe.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new _e(pe.comparator)).toArray()}};/**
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
 */var Tw="IndexedDbIndexManager",qc=new Uint8Array(0),lg=class{constructor(e,t){this.databaseId=t,this.m_=new su,this.p_=new un(n=>cl(n),(n,s)=>nm(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:ft(s)};return Aw(e).put(i)}return P.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[jw(t),""],!1,!0);return Aw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(wn(a.parent))}return n})}addFieldIndex(e,t){let n=go(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=Ei(e);return i.next(o=>{a.put(Cw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=go(e),s=Ei(e),i=Ci(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=go(e),n=Ci(e),s=Ei(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return P.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Ql(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=Ci(e),s=!0,i=new Map;return P.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=ue(),o=[];return P.forEach(i,(c,l)=>{G(Tw,`Using index ${(function(H){return`id=${H.indexId}|cg=${H.collectionGroup}|f=${H.fields.map(J=>`${J.fieldPath}:${J.kind}`).join(",")}`})(c)} to execute ${cl(t)}`);let h=(function(H,J){let ce=rd(J);if(ce===void 0)return null;for(let oe of ll(H,ce.fieldPath))switch(oe.op){case"array-contains-any":return oe.value.arrayValue.values||[];case"array-contains":return[oe.value]}return null})(l,c),f=(function(H,J){let ce=new Map;for(let oe of hs(J))for(let T of ll(H,oe.fieldPath))switch(T.op){case"==":case"in":ce.set(oe.fieldPath.canonicalString(),T.value);break;case"not-in":case"!=":return ce.set(oe.fieldPath.canonicalString(),T.value),Array.from(ce.values())}return null})(l,c),p=(function(H,J){let ce=[],oe=!0;for(let T of hs(J)){let y=T.kind===0?Yy(H,T.fieldPath,H.startAt):Xy(H,T.fieldPath,H.startAt);ce.push(y.value),oe&&(oe=y.inclusive)}return new $n(ce,oe)})(l,c),C=(function(H,J){let ce=[],oe=!0;for(let T of hs(J)){let y=T.kind===0?Xy(H,T.fieldPath,H.endAt):Yy(H,T.fieldPath,H.endAt);ce.push(y.value),oe&&(oe=y.inclusive)}return new $n(ce,oe)})(l,c),g=this.w_(c,l,p),S=this.w_(c,l,C),O=this.b_(c,l,f),U=this.S_(c.indexId,h,g,p.inclusive,S,C.inclusive,O);return P.forEach(U,z=>n.ii(z,t.limit).next(H=>{H.forEach(J=>{let ce=$.fromSegments(J.documentKey);a.has(ce)||(a=a.add(ce),o.push(ce))})}))}).next(()=>o)}return P.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=xR(Ee.create(e.filters,"and")).map(n=>id(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let f=0;f<c;++f){let p=t?this.x_(t[f/l]):qc,C=this.v_(e,p,n[f%l],s),g=this.D_(e,p,i[f%l],a),S=o.map(O=>this.v_(e,p,O,!0));h.push(...this.createRange(C,g,S))}return h}v_(e,t,n,s){let i=new ms(e,$.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new ms(e,$.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Ql(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return P.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new _e(Ge.comparator),h=!1;for(let f of c.filters)for(let p of f.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?h=!0:l=l.add(p.field));for(let f of c.orderBy)f.field.isKeyField()||(l=l.add(f.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new gs;for(let s of hs(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);Gn.$s.Ps(i,a)}return n.n_()}x_(e){let t=new gs;return Gn.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new gs;return Gn.$s.Ps(Lo(this.databaseId,t),n.i_((function(i){let a=hs(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new gs);let i=0;for(let a of hs(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&_r(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);Gn.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new gs;c.seed(o.n_()),Gn.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof de&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=go(e),s=Ei(e);return(t?n.ni(Xp,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return P.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,f){let p=f?new qi(f.sequenceNumber,new Yt($s(f.readTime),new $(wn(f.documentKey)),f.largestBatchId)):qi.empty(),C=h.fields.map(([g,S])=>new Is(Ge.fromServerFormat(g),S));return new Ms(h.indexId,h.collectionGroup,C,p)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ae(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=go(e),i=Ei(e);return this.B_(e).next(a=>s.ni(Xp,IDBKeyRange.bound(t,t)).next(o=>P.forEach(o,c=>i.put(Cw(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return P.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?P.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),P.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?P.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return Ci(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return Ci(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=Ci(e),i=new _e(lr);return s.oi({index:CI,range:IDBKeyRange.only([n.indexId,this.uid,Zc(this.F_(n,t))])},(a,o)=>{i=i.add(new ms(n.indexId,t,Dw(o.arrayValue),Dw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new _e(lr),s=this.C_(t,e);if(s==null)return n;let i=rd(t);if(i!=null){let a=e.data.field(i.fieldPath);if(_r(a))for(let o of a.arrayValue.values||[])n=n.add(new ms(t.indexId,e.key,this.x_(o),s))}else n=n.add(new ms(t.indexId,e.key,qc,s));return n}k_(e,t,n,s,i){G(Tw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,f,p){let C=c.getIterator(),g=l.getIterator(),S=di(C),O=di(g);for(;S||O;){let U=!1,z=!1;if(S&&O){let H=h(S,O);H<0?z=!0:H>0&&(U=!0)}else S!=null?z=!0:U=!0;U?(f(O),O=di(g)):z?(p(S),S=di(C)):(S=di(C),O=di(g))}})(s,i,lr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),P.waitFor(a)}B_(e){let t=1;return Ei(e).oi({index:mI,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>lr(a,o)).filter((a,o,c)=>!o||lr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=lr(a,e),c=lr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,qc,$.empty()),c=s[a+1].l_(this.uid,qc,$.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return lr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(bw)}getMinOffset(e,t){return P.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||X(44426))).next(bw)}};function Aw(r){return Ke(r,tu)}function Ci(r){return Ke(r,bo)}function go(r){return Ke(r,Em)}function Ei(r){return Ke(r,Ao)}function bw(r){j(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;tm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Yt(e.readTime,e.documentKey,t)}/**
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
 */var Pr=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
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
 */var hg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new Pr(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>se.fromTimestamp(new Te(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>_i(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(j(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return _i(e).oi((a,o)=>{let c=_o(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>P.waitFor(i)).next(()=>s)}forEachTarget(e,t){return _i(e).oi((n,s)=>{let i=_o(this.serializer,s);t(i)})}z_(e){return vw(e).get(ql).next(t=>(j(t!==null,2888),t))}H_(e,t){return vw(e).put(ql,t)}J_(e,t){return _i(e).put(TI(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=Th(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return _i(e).oi({range:s,index:gI},(a,o,c)=>{let l=_o(this.serializer,o);mm(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=fr(e);return t.forEach(a=>{let o=ft(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),P.waitFor(s)}removeMatchingKeys(e,t,n){let s=fr(e);return P.forEach(t,i=>{let a=ft(i.path);return P.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=fr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=fr(e),i=ue();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=wn(a[1]),h=new $(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=ft(t.path),s=IDBKeyRange.bound([n],[jw(n)],!1,!0),i=0;return fr(e).oi({index:Cm,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return _i(e).get(t).next(n=>n?_o(this.serializer,n):null)}};function _i(r){return Ke(r,ra)}function vw(r){return Ke(r,vs)}function fr(r){return Ke(r,sa)}/**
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
 */var Bg=class{constructor(e,t){this.db=e,this.garbageCollector=YD(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return jc(e,n)}removeReference(e,t,n){return jc(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return jc(e,t)}eo(e,t){return(function(s,i){let a=!1;return vI(s).ai(o=>bI(s,o,i).next(c=>(c&&(a=!0),P.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,se.min()),fr(e).delete((function(f){return[0,ft(f.path)]})(a))))});s.push(c)}}).next(()=>P.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return jc(e,t)}X_(e,t){let n=fr(e),s,i=Bt.Lr;return n.oi({index:Cm},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Bt.Lr&&t(new $(wn(s)),i),i=l,s=c):i=Bt.Lr}).next(()=>{i!==Bt.Lr&&t(new $(wn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function jc(r,e){return fr(r).put((function(n,s){return{targetId:0,path:ft(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function PI(r,e){let t=e;for(let n of r.stages)t=kR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Sh(r,e){return PI(r,[e]).length>0}function NI(r,e){return Ne(r)?Sh(r,e):yh(r,e)}function kR(r,e,t){if(e instanceof js)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Js)return(function(s,i,a){return a.filter(o=>{let c=To(ie(i.condition).evaluate(s,o));return c!==void 0&&Qt(c,St)})})(r,e,t);if(e instanceof Ks)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Zi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof ea)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof An)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof zt)return(function(s,i,a){let o=i.orderings.map(c=>({no:ie(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:f}of o){let p=To(h.evaluate(s,c)),C=To(h.evaluate(s,l)),g=dt(p??Wn,C??Wn);if(g!==0)return f==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function fg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof zt)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=To(ie(s.expr).evaluate({serializer:r.serializer},t)),a=To(ie(s.expr).evaluate({serializer:r.serializer},n)),o=dt(i||Wn,a||Wn);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function Ff(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof An)return{limit:t.limit}}}/**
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
 */var Yl=class{constructor(){this.changes=new un(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,at.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?P.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var dg=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return hr(e).put(n)}removeEntry(e,t,n){return hr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],Jl(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=at.newInvalidDocument(t);return hr(e).oi({index:Xc,range:IDBKeyRange.only(mo(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:at.newInvalidDocument(t)};return hr(e).oi({index:Xc,range:IDBKeyRange.only(mo(t))},(s,i)=>{n={document:this.io(t,i),size:jl(i)}}).next(()=>n)}getEntries(e,t){let n=qe();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=qe();return hr(e).oi((n,s)=>{let i=this.io($.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=qe(),s=new be($.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,jl(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return P.resolve();let s=new _e(Pw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(mo(s.first()),mo(s.last())),a=s.getIterator(),o=a.getNext();return hr(e).oi({index:Xc,range:i},(c,l,h)=>{let f=$.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&Pw(o,f)<0;)n(o,null),o=a.getNext();o&&o.isEqual(f)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(mo(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=Ne(t)?pe.fromString(Cu(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),Jl(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return hr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=qe();for(let f of l){let p=this.io($.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);p.isFoundDocument()&&(NI(t,p)||s.has(p.key))&&(h=h.insert(p.key,p))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=qe(),a=Rw(t,n),o=Rw(t,Yt.max());return hr(e).oi({index:pI,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let f=this.io($.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new pg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Sw(e).get(Yp).next(t=>(j(!!t,20021),t))}ro(e,t){return Sw(e).put(Yp,t)}io(e,t){if(t){let n=PR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(se.min())))return n}return at.newInvalidDocument(e)}};function OI(r){return new dg(r)}var pg=class extends Yl{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new un(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new _e((i,a)=>ae(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=gw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=jl(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=gw(this.uo.serializer,a.convertToNoDocument(se.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),P.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Sw(r){return Ke(r,eu)}function hr(r){return Ke(r,Hl)}function mo(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Rw(r,e){let t=e.documentKey.path.toArray();return[r,Jl(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Pw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=ae(t[i],n[i]),s)return s;return s=ae(t.length,n.length),s||(s=ae(t[t.length-2],n[n.length-2]),s||ae(t[t.length-1],n[n.length-1]))}/**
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
 */var gg=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Xl=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&wo(n.mutation,s,Ft.empty(),Te.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ue()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ue()){let s=Jt();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=fs();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=Jt();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ue()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=qe(),a=Io(),o=(function(){return Io()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof on)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),wo(h.mutation,l,h.mutation.getFieldMask(),Te.now())):a.set(l.key,Ft.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new gg(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=Io(),s=new be((a,o)=>a-o),i=ue();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||Ft.empty();h=o.applyToLocalView(l,h),n.set(c,h);let f=(s.get(o.batchId)||ue()).add(c);s=s.insert(o.batchId,f)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,f=ND();h.forEach(p=>{if(!i.has(p)){let C=CD(t.get(p),n.get(p));C!==null&&f.set(p,C),i=i.add(p)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,f))}return P.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Ne(t)?this.getDocumentsMatchingPipeline(e,t,n,s):fS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):vD(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):P.resolve(Jt()),o=Hi,c=i;return a.next(l=>P.forEach(l,(h,f)=>(o<f.largestBatchId&&(o=f.largestBatchId),i.get(h)?P.resolve():this.remoteDocumentCache.getEntry(e,h).next(p=>{c=c.insert(h,p)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,ue())).next(h=>({batchId:o,changes:PD(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new $(t)).next(n=>{let s=fs();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=fs();return this.indexManager.getCollectionParents(e,i).next(o=>P.forEach(o,c=>{let l=(function(f,p){return new ji(p,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((f,p)=>{a=a.insert(f,p)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>yh(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(jn(t)==="collection_group"){let i=dm(t),a=fs();return this.indexManager.getCollectionParents(e,i).next(o=>P.forEach(o,c=>{let l=(function(f,p){let C=f.stages.map(g=>g instanceof Ks?new js(p.canonicalString(),{}):g);return new et(f.serializer,C)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((f,p)=>{a=a.insert(f,p)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,jn(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=ue();for(let c of Ll(t))o=o.add($.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new q("invalid-argument",`Invalid pipeline source to execute offline: ${Kn(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>Sh(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,at.newInvalidDocument(o)))});let s=fs();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&wo(o.mutation,a,Ft.empty(),Te.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(jn(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,pe.fromString(Cu(t)),n);case"collection_group":throw new q("invalid-argument",`Unexpected collection group pipeline: ${Kn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Ll(t).map(s=>$.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new q("invalid-argument",`Failed to get overlays for pipeline: ${Kn(t)}`)}}};/**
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
 */var mg=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return P.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:yt(s.createTime)}})(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:AI(s.bundledQuery),readTime:yt(s.readTime)}})(t)),P.resolve()}};/**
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
 */var Cg=class{constructor(){this.overlays=new be($.comparator),this.ho=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){let n=Jt();return P.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=Jt();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),P.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),P.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),P.resolve()}getOverlaysForCollection(e,t,n){let s=Jt(),i=t.length+1,a=new $(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return P.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new be((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=Jt(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=Jt(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return P.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new ru(t,n));let i=this.ho.get(t);i===void 0&&(i=ue(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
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
 */var Eg=class{constructor(){this.sessionToken=we.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}};/**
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
 */var iu=class{constructor(){this.To=new _e(Me.Po),this.Io=new _e(Me.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new Me(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new Me(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new $(new pe([])),n=new Me(t,e),s=new Me(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new $(new pe([])),n=new Me(t,e),s=new Me(t,e+1),i=ue();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new Me(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},Me=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return $.comparator(e.key,t.key)||ae(e.wo,t.wo)}static Ro(e,t){return ae(e.wo,t.wo)||$.comparator(e.key,t.key)}};/**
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
 */var _g=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new _e(Me.Po)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Xo(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new Me(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return P.resolve(a)}lookupMutationBatch(e,t){return P.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return P.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?ws:this.ss-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new Me(t,0),s=new Me(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),P.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new _e(ae);return t.forEach(s=>{let i=new Me(s,0),a=new Me(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),P.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;$.isDocumentKey(i)||(i=i.child(""));let a=new Me(new $(i),0),o=new _e(ae);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),P.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){j(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return P.forEach(t.mutations,s=>{let i=new Me(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new Me(t,0),s=this.bo.firstAfterOrEqual(n);return P.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var yg=class{constructor(e){this.Co=e,this.docs=(function(){return new be($.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return P.resolve(n?n.document.mutableCopy():at.newInvalidDocument(t))}getEntries(e,t){let n=qe();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():at.newInvalidDocument(s))}),P.resolve(n)}getAllEntries(e){let t=qe();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),P.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Ne(t)?(i=pe.fromString(Cu(t)),a=h=>Sh(t,h)):(i=t.path,a=h=>yh(t,h));let o=qe(),c=new $(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:f}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||tm(AD(f),n)<=0||(s.has(f.key)||a(f))&&(o=o.insert(f.key,f.mutableCopy()))}return P.resolve(o)}getAllFromCollectionGroup(e,t,n,s){X(9500)}Fo(e,t){return P.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new wg(this)}getSize(e){return P.resolve(this.size)}},wg=class extends Yl{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),P.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var Dg=class{constructor(e){this.persistence=e,this.Oo=new un(t=>Th(t),mm),this.lastRemoteSnapshotVersion=se.min(),this.highestTargetId=0,this.Mo=0,this.No=new iu,this.targetCount=0,this.Bo=Pr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),P.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Pr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.J_(t),P.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),P.waitFor(i).next(()=>s)}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return P.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),P.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),P.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),P.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return P.resolve(n)}containsKey(e,t){return P.resolve(this.No.containsKey(t))}};/**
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
 */var au=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Bt(0),this.Uo=!1,this.Uo=!0,this.ko=new Eg,this.referenceDelegate=e(this),this.Qo=new Dg(this),this.indexManager=new cg,this.remoteDocumentCache=(function(s){return new yg(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new Kl(t),this.Ko=new mg(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Cg,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new _g(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){G("MemoryPersistence","Starting transaction:",e);let s=new Ig(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return P.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},Ig=class extends Tl{constructor(e){super(),this.currentSequenceNumber=e}},Zl=class r{constructor(e){this.persistence=e,this.zo=new iu,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw X(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),P.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),P.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.Yo,n=>{let s=$.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,se.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return P.or([()=>P.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},eh=class r{constructor(e,t){this.persistence=e,this.Xo=new un(n=>ft(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=YD(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return P.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?P.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,se.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),P.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),P.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=il(e.data.value)),t}eo(e,t,n){return P.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return P.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var Tg=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new Al("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(Eu)})(e),(function(c){c.createObjectStore(Zo,{keyPath:aR}),c.createObjectStore(sn,{keyPath:dw,autoIncrement:!0}).createIndex(ys,pw,{unique:!0}),c.createObjectStore(na)})(e),Nw(e),(function(c){c.createObjectStore(Bs)})(e));let a=P.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(sa),c.deleteObjectStore(ra),c.deleteObjectStore(vs)})(e),Nw(e)),a=a.next(()=>(function(c){let l=c.store(vs),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:se.min().toTimestamp(),targetCount:0};return l.put(ql,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(sn).ni().next(f=>{c.deleteObjectStore(sn),c.createObjectStore(sn,{keyPath:dw,autoIncrement:!0}).createIndex(ys,pw,{unique:!0});let p=l.store(sn),C=f.map(g=>p.put(g));return P.waitFor(C)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(ia,{keyPath:pR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(eu)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(Ah,{keyPath:gR})})(e),(function(c){c.createObjectStore(bh,{keyPath:mR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(vh,{keyPath:IR});l.createIndex(Zp,TR,{unique:!1}),l.createIndex(EI,AR,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(Hl,{keyPath:uR});l.createIndex(Xc,cR),l.createIndex(pI,lR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(Bs))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(Em,{keyPath:CR,autoIncrement:!0}).createIndex(Xp,ER,{unique:!1}),c.createObjectStore(Ao,{keyPath:_R}).createIndex(mI,yR,{unique:!1}),c.createObjectStore(bo,{keyPath:wR}).createIndex(CI,DR,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(Ao).clear()}).next(()=>{t.objectStore(bo).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(_m,{keyPath:bR})})(e)})),n<18&&s>=18&&gB()&&(a=a.next(()=>{t.objectStore(Ao).clear()}).next(()=>{t.objectStore(bo).clear()})),a}ta(e){let t=0;return e.store(Bs).oi((n,s)=>{t+=jl(s)}).next(()=>{let n={byteSize:t};return e.store(eu).put(Yp,n)})}ea(e){let t=e.store(Zo),n=e.store(sn);return t.ni().next(s=>P.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,ws],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(ys,a).next(o=>P.forEach(o,c=>{j(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=ps(this.serializer,c);return II(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(sa),n=e.store(Bs);return e.store(vs).get(ql).next(s=>{let i=[];return n.oi((a,o)=>{let c=new pe(a),l=(function(f){return[0,ft(f)]})(c);i.push(t.get(l).next(h=>h?P.resolve():(f=>t.put({targetId:0,path:ft(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>P.waitFor(i))})}ra(e,t){e.createObjectStore(tu,{keyPath:dR});let n=t.store(tu),s=new su,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:ft(c)})}};return t.store(Bs).oi({_i:!0},(a,o)=>{let c=new pe(a);return i(c.popLast())}).next(()=>t.store(na).oi({_i:!0},([a,o,c],l)=>{let h=wn(o);return i(h.popLast())}))}ia(e){let t=e.store(ra);return t.oi((n,s)=>{let i=_o(this.serializer,s),a=TI(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(Bs),s=[];return n.oi((i,a)=>{let o=t.store(Hl),c=(function(f){return f.document?new $(pe.fromString(f.document.name).popFirst(5)):f.noDocument?$.fromSegments(f.noDocument.path):f.unknownDocument?$.fromSegments(f.unknownDocument.path):X(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>P.waitFor(s))}_a(e,t){let n=t.store(sn),s=OI(this.serializer),i=new au(Zl.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??ue();ps(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),P.forEach(o,(c,l)=>{let h=new Ze(l),f=Wl.ns(this.serializer,h),p=i.getIndexManager(h),C=zl.ns(h,this.serializer,p,i.referenceDelegate);return new Xl(s,C,f,p).recalculateAndSaveOverlaysForDocumentKeys(new nu(t,Bt.Lr),c).next()})})}};function Nw(r){r.createObjectStore(sa,{keyPath:BR}).createIndex(Cm,fR,{unique:!0}),r.createObjectStore(ra,{keyPath:"targetId"}).createIndex(gI,hR,{unique:!0}),r.createObjectStore(vs)}var Br="IndexedDbPersistence",Lf=18e5,Vf=5e3,Mf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",xI="main",Ag=class r{constructor(e,t,n,s,i,a,o,c,l,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=f,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=p=>Promise.resolve(),!r.En())throw new q(L.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Bg(this,s),this.Pa=t+xI,this.serializer=new Kl(c),this.Ia=new Tr(this.Pa,this.ua,new Tg(this.serializer)),this.ko=new ng,this.Qo=new hg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=OI(this.serializer),this.Ko=new tg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Fe(Br,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new q(L.FAILED_PRECONDITION,Mf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Bt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Kc(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(Mr(e))return G(Br,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return G(Br,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return Co(e).get(pi).next(t=>P.resolve(this.ba(t)))}Sa(e){return Kc(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,Lf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=Ke(t,ia);return n.ni().next(s=>{let i=this.Da(s,Lf),a=s.filter(o=>i.indexOf(o)===-1);return P.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?P.resolve(!0):Co(e).get(pi).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Vf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new q(L.FAILED_PRECONDITION,Mf);return!1}}return!(!this.networkEnabled||!this.inForeground)||Kc(e).ni().next(n=>this.Da(n,Vf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&G(Br,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[Eu,ia],e=>{let t=new nu(e,Bt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>Kc(e).ni().next(t=>this.Da(t,Lf).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return zl.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new lg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Wl.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){G(Br,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?RR:c===17?DI:c===16?SR:c===15?ym:c===14?wI:c===13?yI:c===12?vR:c===11?_I:void X(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new nu(o,this.$o?this.$o.next():Bt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Fe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new q(L.FAILED_PRECONDITION,WD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return Co(e).get(pi).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Vf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new q(L.FAILED_PRECONDITION,Mf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Co(e).put(pi,t)}static En(){return Tr.En()}ya(e){let t=Co(e);return t.get(pi).next(n=>this.ba(n)?(G(Br,"Releasing primary lease."),t.delete(pi)):P.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Fe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;pB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return G(Br,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Fe(Br,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Fe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Co(r){return Ke(r,Eu)}function Kc(r){return Ke(r,ia)}function Dm(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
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
 */var bg=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=ue(),s=ue();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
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
 */function FR(r,e){return $.comparator(r.key,e.key)}/**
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
 */var vg=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var th=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return pB()?8:QD(xe())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new vg;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Ne(t)?P.resolve():n.documentReadCount<this.Wa?(yi()<=fe.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",Do(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),P.resolve()):(yi()<=fe.DEBUG&&G("QueryEngine","Query:",Do(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(yi()<=fe.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",Do(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Vt(t))):P.resolve())}za(e,t){if(Ne(t))return P.resolve(null);let n=t;if(Zy(n))return P.resolve(null);let s=Vt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=hl(n,null,"F"),s=Vt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=ue(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,hl(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(Ne(t)?(function(a){for(let o of a.stages){if(o instanceof An||o instanceof Fl)return!1;if(o instanceof Js){if(o.condition instanceof Pl&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Yn&&o.condition._expr.params[0].fieldName===Cn)continue;return!1}}return!0})(t):Zy(t))||s.isEqual(se.min())?P.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?P.resolve(null):(yi()<=fe.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Bw(t)),this.eu(e,a,t,TD(s,Hi)).next(o=>o))})}Za(e,t){let n,s;return Ne(e)?(n=new _e(FR),s=i=>Sh(e,i)):(n=new _e(sm(e)),s=i=>yh(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Ne(e))return(function(o){return o.stages.some(c=>c instanceof An||c instanceof Fl)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return yi()<=fe.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",Bw(t)),this.ja.getDocumentsMatchingQuery(e,t,Yt.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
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
 */var Im="LocalStore",LR=3e8,Sg=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new be(ae),this.ru=new un(i=>Th(i),mm),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Xl(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function kI(r,e,t,n){return new Sg(r,e,t,n)}async function FI(r,e){let t=te(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=ue();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function VR(r,e){let t=te(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let f=l.batch,p=f.keys(),C=P.resolve();return p.forEach(g=>{C=C.next(()=>h.getEntry(c,g)).next(S=>{let O=l.docVersions.get(g);j(O!==null,48541),S.version.compareTo(O)<0&&(f.applyToRemoteDocument(S,l),S.isValidDocument()&&(S.setReadTime(l.commitVersion),h.addEntry(S)))})}),C.next(()=>o.mutationQueue.removeMutationBatch(c,f))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=ue();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function LI(r){let e=te(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function MR(r,e){let t=te(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,f)=>{let p=s.get(f);if(!p)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,f).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,f)));let C=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?C=C.withResumeToken(we.EMPTY_BYTE_STRING,se.min()).withLastLimboFreeSnapshotVersion(se.min()):h.resumeToken.approximateByteSize()>0&&(C=C.withResumeToken(h.resumeToken,n)),s=s.insert(f,C),(function(S,O,U){return S.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=LR?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(p,C,h)&&o.push(t.Qo.updateTargetData(i,C))});let c=qe(),l=ue();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(GR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(se.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(f=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return P.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function GR(r,e,t){let n=ue(),s=ue();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=qe();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(se.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):G(Im,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function UR(r,e){let t=te(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ws),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function nh(r,e){let t=te(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,P.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Ws(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function aa(r,e,t){let n=te(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Mr(a))throw a;G(Im,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function Rg(r,e,t){let n=te(r),s=se.min(),i=ue();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let f=te(c),p=f.ru.get(h);return p!==void 0?P.resolve(f.nu.get(p)):f.Qo.getTargetData(l,h)})(n,a,Ne(e)?e:Vt(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:se.min(),t?i:ue())).next(o=>(MI(n,o),{documents:o,cu:i})))}function VI(r,e){let t=te(r),n=te(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function Pg(r,e){let t=te(r),n=t.iu.get(e)||se.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,TD(n,Hi),Number.MAX_SAFE_INTEGER)).then(s=>(MI(t,s),s))}function MI(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||se.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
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
 */var Ng=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Fe(t),this.Au=!1):G("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var vn="RemoteStore",Og=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Pr(1e3),this.xu=new Pr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Ys(this)&&(G(vn,"Restarting streams for network reachability change."),await(async function(c){let l=te(c);l.vu.add(4),await _u(l),l.Fu.set("Unknown"),l.vu.delete(4),await Rh(l)})(this))})}),this.Fu=new Ng(n,s)}};async function Rh(r){if(Ys(r))for(let e of r.Du)await e(!0)}async function _u(r){for(let e of r.Du)await e(!1)}function xg(r,e){return r.wu.get(e)||void 0}function Ph(r,e){let t=te(r),n=xg(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=xg(o,c);l!==void 0&&o.bu.delete(l);let h=(function(p,C){return C%2!=0?p.xu.next():p.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);G(vn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Ws(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),bm(t)?Am(t):pa(t).cr()&&Tm(t,i)}function oa(r,e){let t=te(r),n=pa(t),s=xg(t,e);G(vn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&GI(t,s),t.yu.size===0&&(n.cr()?n.hr():Ys(t)&&t.Fu.set("Unknown"))}function Tm(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(se.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void G(vn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}pa(r).wr(e)}function GI(r,e){r.Ou.st(e),pa(r).br(e)}function Am(r){r.Ou=new ud({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):ue()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),pa(r).start(),r.Fu.Vu()}function bm(r){return Ys(r)&&!pa(r).ur()&&r.yu.size>0}function Ys(r){return te(r).vu.size===0}function UI(r){r.Ou=void 0}async function HR(r){r.Fu.set("Online")}async function qR(r){r.yu.forEach((e,t)=>{Tm(r,e)})}async function jR(r,e){UI(r),bm(r)?(r.Fu.mu(e),Am(r)):r.Fu.set("Unknown")}async function KR(r,e,t){if(r.Fu.set("Online"),e instanceof fl&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){G(vn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await rh(r,n)}else if(e instanceof Ri?r.Ou.It(e):e instanceof Bl?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(se.min()))try{let n=await LI(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let f=i.yu.get(h);f&&i.yu.set(h,f.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let f=i.yu.get(l);if(!f)return;i.yu.set(l,f.withResumeToken(we.EMPTY_BYTE_STRING,f.snapshotVersion)),GI(i,l);let p=new Ws(f.target,l,h,f.sequenceNumber);Tm(i,p)});let c=(function(h,f){let p=new Map;f.targetChanges.forEach((g,S)=>{let O=h.bu.get(S);O!==void 0&&p.set(O,g)});let C=new be(ae);return f.targetMismatches.forEach((g,S)=>{let O=h.bu.get(g);O!==void 0&&(C=C.insert(O,S))}),new Ki(f.snapshotVersion,p,C,f.documentUpdates,f.augmentedDocumentUpdates,f.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){G(vn,"Failed to raise snapshot:",n),await rh(r,n)}}async function rh(r,e,t){if(!Mr(e))throw e;r.vu.add(1),await _u(r),r.Fu.set("Offline"),t||(t=()=>LI(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{G(vn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await Rh(r)})}function HI(r,e){return e().catch(t=>rh(r,t,e))}async function da(r){let e=te(r),t=Nr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:ws;for(;JR(e);)try{let s=await UR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,zR(e,s)}catch(s){await rh(e,s)}qI(e)&&jI(e)}function JR(r){return Ys(r)&&r.gu.length<10}function zR(r,e){r.gu.push(e);let t=Nr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function qI(r){return Ys(r)&&!Nr(r).ur()&&r.gu.length>0}function jI(r){Nr(r).start()}async function WR(r){Nr(r).Fr()}async function QR(r){let e=Nr(r);for(let t of r.gu)e.vr(t.mutations)}async function $R(r,e,t){let n=r.gu.shift(),s=$p.from(n,e,t);await HI(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await da(r)}async function YR(r,e){e&&Nr(r).Sr&&await(async function(n,s){if((function(a){return mS(a)&&a!==L.ABORTED})(s.code)){let i=n.gu.shift();Nr(n).Er(),await HI(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await da(n)}})(r,e),qI(r)&&jI(r)}async function Ow(r,e){let t=te(r);t.asyncQueue.verifyOperationInProgress(),G(vn,"RemoteStore received new credentials");let n=Ys(t);t.vu.add(3),await _u(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Rh(t)}async function kg(r,e){let t=te(r);e?(t.vu.delete(2),await Rh(t)):e||(t.vu.add(2),await _u(t),t.Fu.set("Unknown"))}function pa(r){return r.Mu||(r.Mu=(function(t,n,s){let i=te(t);return i.Mr(),new wd(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:HR.bind(null,r),wn:qR.bind(null,r),Sn:jR.bind(null,r),yr:KR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),bm(r)?Am(r):r.Fu.set("Unknown")):(await r.Mu.stop(),UI(r))})),r.Mu}function Nr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=te(t);return i.Mr(),new Dd(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:WR.bind(null,r),Sn:YR.bind(null,r),Dr:QR.bind(null,r),Cr:$R.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await da(r)):(await r.Nu.stop(),r.gu.length>0&&(G(vn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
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
 */var ou=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Fe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var Fg=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new Mt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function vm(r,e){if(Fe("AsyncQueue",`${e}: ${r}`),Mr(r))return new q(L.UNAVAILABLE,`${e}: ${r}`);throw r}/**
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
 */var vo="IndexBackfiller",Lg=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){G(vo,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();G(vo,`Documents written: ${t}`)}catch(t){Mr(t)?G(vo,"Ignoring IndexedDB error during index backfill: ",t):await Vr(t)}await this.Ju(6e4)})}},Vg=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return P.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return G(vo,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(G(vo,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=AD(i);tm(a,n)>0&&(n=a)}),new Yt(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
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
 */var KI="firestore_clients";function xw(r,e){return`${KI}_${r}_${e}`}var JI="firestore_mutations";function kw(r,e,t){let n=`${JI}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var zI="firestore_targets";function Gf(r,e){return`${zI}_${r}_${e}`}/**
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
 */var mn="SharedClientState",sh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new q(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Fe(mn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},So=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new q(n.error.code,n.error.message))),i?new r(e,n.state,s):(Fe(mn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},ih=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=im();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=eD(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Fe(mn,`Failed to parse client data for instance '${e}': ${t}`),null)}},Mg=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Fe(mn,`Failed to parse online state: ${e}`),null)}},uu=class{constructor(){this.activeTargetIds=im()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},Ro=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new be(ae),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=xw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new uu),this.hc=new RegExp(`^${KI}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${JI}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${zI}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(xw(this.persistenceKey,n));if(s){let i=ih.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(Gf(this.persistenceKey,e));if(s){let i=So.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Gf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return G(mn,"READ",e,t),t}setItem(e,t){G(mn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){G(mn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(G(mn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Fe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=Bt.Lr;if(i!=null)try{let o=JSON.parse(i);j(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Fe(mn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==Bt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new sh(this.currentUser,e,t,n),i=kw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=kw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=Gf(this.persistenceKey,e),i=new So(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return ih.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return sh.tc(new Ze(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return So.tc(s,t)}Vc(e){return Mg.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);G(mn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=im();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},ah=class{constructor(){this.Qc=new uu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new uu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */function WI(){return typeof window<"u"?window:null}function el(){return typeof document<"u"?document:null}/**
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
 */var cu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||$.comparator(t.key,n.key):(t,n)=>$.comparator(t.key,n.key),this.keyedMap=fs(),this.sortedSet=new be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var oh=class{constructor(){this.Kc=new be($.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):X(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},ua=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,cu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ih(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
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
 */var Gg=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Ug=class{constructor(){this.queries=Fw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=te(t),i=s.queries;s.queries=Fw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new q(L.ABORTED,"Firestore shutting down"))}};function Fw(){return new un(r=>fI(r),Ih)}async function Sm(r,e){let t=te(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Gg,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=vm(a,`Initialization of query '${Ne(e.query)?Kn(e.query):Do(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Pm(t)}async function Rm(r,e){let t=te(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function XR(r,e){let t=te(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&Pm(t)}function ZR(r,e,t){let n=te(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function Pm(r){r.Yc.forEach(e=>{e.next()})}var Hg;(function(r){r.Default="default",r.Cache="cache"})(Hg||(Hg={}));var lu=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new ua(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=ua.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Hg.Cache}};/**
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
 */var uh=class{constructor(e){this.key=e}},ch=class{constructor(e){this.key=e}},qg=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ue(),this.mutatedKeys=ue(),this.Rl=Ne(e)?fg(e):sm(e),this.Al=new cu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new oh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((f,p)=>{let C=s.get(f),g=NI(this.query,p)?p:null,S=!!C&&this.mutatedKeys.has(C.key),O=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),U=!1;C&&g?C.data.isEqual(g.data)?S!==O&&(n.track({type:3,doc:g}),U=!0):this.pl(C,g)||(n.track({type:2,doc:g}),U=!0,(c&&this.Rl(g,c)>0||l&&this.Rl(g,l)<0)&&(o=!0)):!C&&g?(n.track({type:0,doc:g}),U=!0):C&&!g&&(n.track({type:1,doc:C}),U=!0,(c||l)&&(o=!0)),U&&(g?(a=a.add(g),i=O?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))});let h=this.gl(this.query);if(h)if(Ne(this.query)){let f=[];a.forEach(g=>f.push(g));let p=PI(this.query,f),C=new cu(fg(this.query));for(let g of p)C=C.add(g);a.forEach(g=>{C.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=C}else{let f=this.yl(this.query);for(;a.size>h;){let p=f==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return Ne(e)?Ff(e)?.limit:e.limit||void 0}yl(e){if(Ne(e)){let t=Ff(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Ne(e)){let n=Ff(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,f)=>(function(C,g){let S=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X(20277,{Bt:O})}};return S(C)-S(g)})(h.type,f.type)||this.Rl(h.doc,f.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new ua(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new oh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=ue(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new ch(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new uh(n))}),t}vl(e){this.Tl=e.cu,this.Il=ue();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return ua.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},ga="SyncEngine",jg=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Kg=class{constructor(e){this.key=e,this.Cl=!1}},Jg=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new un(o=>fI(o),Ih),this.Ml=new Map,this.Nl=new Set,this.Bl=new be($.comparator),this.Ll=new Map,this.$l=new iu,this.Ul={},this.kl=new Map,this.Ql=Pr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function eP(r,e,t=!0){let n=Nh(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await QI(n,e,t,!0),s}async function tP(r,e){let t=Nh(r);await QI(t,e,!0,!1)}async function QI(r,e,t,n){let s=await nh(r.localStore,Ne(e)?e:Vt(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await Nm(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&Ph(r.remoteStore,s),o}async function Nm(r,e,t,n,s){r.Kl=(f,p,C)=>(async function(S,O,U,z){let H=O.view.dl(U);H.Xa&&(H=await Rg(S.localStore,O.query,!1).then(({documents:T})=>O.view.dl(T,H)));let J=z&&z.targetChanges.get(O.targetId),ce=z&&z.targetMismatches.get(O.targetId)!=null,oe=O.view.applyChanges(H,S.isPrimaryClient,J,ce);return zg(S,O.targetId,oe.Sl),oe.snapshot})(r,f,p,C);let i=await Rg(r.localStore,e,!0),a=new qg(e,i.cu),o=a.dl(i.documents),c=Mo.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);zg(r,t,l.Sl);let h=new jg(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function nP(r,e,t){let n=te(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!Ih(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await aa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&oa(n.remoteStore,s.targetId),ca(n,s.targetId)}).catch(Vr)):(ca(n,s.targetId),await aa(n.localStore,s.targetId,!0))}async function rP(r,e){let t=te(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),oa(t.remoteStore,n.targetId))}async function sP(r,e,t){let n=Fm(r);try{let s=await(function(a,o){let c=te(a),l=Te.now(),h=o.reduce((C,g)=>C.add(g.key),ue()),f,p;return c.persistence.runTransaction("Locally write mutations","readwrite",C=>{let g=qe(),S=ue();return c.su.getEntries(C,h).next(O=>{g=O,g.forEach((U,z)=>{z.isValidDocument()||(S=S.add(U))})}).next(()=>c.localDocuments.getOverlayedDocuments(C,g)).next(O=>{f=O;let U=[];for(let z of o){let H=hS(z,f.get(z.key).overlayedDocument);H!=null&&U.push(new on(z.key,H,fD(H.value.mapValue),_t.exists(!0)))}return c.mutationQueue.addMutationBatch(C,l,U,o)}).next(O=>{p=O;let U=O.applyToLocalDocumentSet(f,S);return c.documentOverlayCache.saveOverlays(C,O.batchId,U)})}).then(()=>({batchId:p.batchId,changes:PD(f)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new be(ae)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await Gr(n,s.changes),await da(n.remoteStore)}catch(s){let i=vm(s,"Failed to persist write");t.reject(i)}}async function $I(r,e){let t=te(r);try{let n=await MR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(j(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?j(a.Cl,14607):s.removedDocuments.size>0&&(j(a.Cl,42227),a.Cl=!1))}),await Gr(t,n,e)}catch(n){await Vr(n)}}function Lw(r,e,t){let n=te(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=te(a);c.onlineState=o;let l=!1;c.queries.forEach((h,f)=>{for(let p of f.zc)p.Zc(o)&&(l=!0)}),l&&Pm(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function iP(r,e,t){let n=te(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new be($.comparator);a=a.insert(i,at.newNoDocument(i,se.min()));let o=ue().add(i),c=new Ki(se.min(),new Map,new be(ae),a,qe(),o);await $I(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),km(n)}else await aa(n.localStore,e,!1).then(()=>ca(n,e,t)).catch(Vr)}async function aP(r,e){let t=te(r),n=e.batch.batchId;try{let s=await VR(t.localStore,e);xm(t,n,null),Om(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Gr(t,s)}catch(s){await Vr(s)}}async function oP(r,e,t){let n=te(r);try{let s=await(function(a,o){let c=te(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(f=>(j(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(l,f))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);xm(n,e,t),Om(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Gr(n,s)}catch(s){await Vr(s)}}function Om(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function xm(r,e,t){let n=te(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function ca(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||YI(r,n)})}function YI(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(oa(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),km(r))}function zg(r,e,t){for(let n of t)n instanceof uh?(r.$l.addReference(n.key,e),uP(r,n)):n instanceof ch?(G(ga,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||YI(r,n.key)):X(19791,{Gl:n})}function uP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(G(ga,"New document in limbo: "+t),r.Nl.add(n),km(r))}function km(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new $(pe.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Kg(t)),r.Bl=r.Bl.insert(t,n),Ph(r.remoteStore,new Ws(Vt(Ba(t.path)),n,"TargetPurposeLimboResolution",Bt.Lr))}}async function Gr(r,e,t){let n=te(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=bg.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=te(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>P.forEach(l,p=>P.forEach(p.Ua,C=>h.persistence.referenceDelegate.addReference(f,p.targetId,C)).next(()=>P.forEach(p.ka,C=>h.persistence.referenceDelegate.removeReference(f,p.targetId,C)))))}catch(f){if(!Mr(f))throw f;G(Im,"Failed to update sequence numbers: "+f)}for(let f of l){let p=f.targetId;if(!f.fromCache){let C=h.nu.get(p),g=C.snapshotVersion,S=C.withLastLimboFreeSnapshotVersion(g);h.nu=h.nu.insert(p,S)}}})(n.localStore,i))}async function cP(r,e){let t=te(r);if(!t.currentUser.isEqual(e)){G(ga,"User change. New user:",e.toKey());let n=await FI(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new q(L.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Gr(t,n.ou)}}function lP(r,e){let t=te(r),n=t.Ll.get(e);if(n&&n.Cl)return ue().add(n.key);{let s=ue(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function hP(r,e){let t=te(r),n=await Rg(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&zg(t,e.targetId,s.Sl),s}async function BP(r,e){let t=te(r);return Pg(t.localStore,e).then(n=>Gr(t,n))}async function fP(r,e,t,n){let s=te(r),i=await(function(o,c){let l=te(o),h=te(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.rs(f,c).next(p=>p?l.localDocuments.getDocuments(f,p):P.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await da(s.remoteStore):t==="acknowledged"||t==="rejected"?(xm(s,e,n||null),Om(s,e),(function(o,c){te(te(o).mutationQueue).cs(c)})(s.localStore,e)):X(6720,"Unknown batchState",{jl:t}),await Gr(s,i)):G(ga,"Cannot apply mutation batch with id: "+e)}async function dP(r,e){let t=te(r);if(Nh(t),Fm(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await Vw(t,n.toArray());t.ql=!0,await kg(t.remoteStore,!0);for(let i of s)Ph(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(ca(t,a),aa(t.localStore,a,!0))),oa(t.remoteStore,a)}),await s,await Vw(t,n),(function(a){let o=te(a);o.Ll.forEach((c,l)=>{oa(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new be($.comparator)})(t),t.ql=!1,await kg(t.remoteStore,!1)}}async function Vw(r,e,t){let n=te(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await nh(n.localStore,Ne(c[0])?c[0]:Vt(c[0]));for(let l of c){let h=n.Ol.get(l),f=await hP(n,h);f.snapshot&&i.push(f.snapshot)}}else{let l=await VI(n.localStore,a);o=await nh(n.localStore,l),await Nm(n,XI(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function XI(r){return Mn(r)?r:bD(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function pP(r){return(function(t){return te(te(t).persistence).La()})(te(r).localStore)}async function gP(r,e,t,n){let s=te(r);if(s.ql)return void G(ga,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(Ne(i[0]))switch(jn(i[0])){case"collection_group":case"collection":a=await Pg(s.localStore,uI(i[0]));break;case"documents":a=await(function(l,h){let f=te(l),p=ue(...Ll(h).map(C=>$.fromPath(C)));return f.persistence.runTransaction("Get documents for pipeline","readonly",C=>f.su.getEntries(C,p)).then(C=>C)})(s.localStore,i[0]);break;default:Wt(""),a=fs()}else a=await Pg(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Ki.createSynthesizedRemoteEventForCurrentChange(e,t==="current",we.EMPTY_BYTE_STRING);await Gr(s,a,o);break}case"rejected":await aa(s.localStore,e,!0),ca(s,e,n);break;default:X(64155,t)}}async function mP(r,e,t){let n=Nh(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){G(ga,"Adding an already active target "+s);continue}let i=await VI(n.localStore,s),a=await nh(n.localStore,i);await Nm(n,XI(i),a.targetId,!1,a.resumeToken),Ph(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await aa(n.localStore,s,!1).then(()=>{oa(n.remoteStore,s),ca(n,s)}).catch(Vr)}}function Nh(r){let e=te(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=$I.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=lP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=iP.bind(null,e),e.Fl.yr=XR.bind(null,e.eventManager),e.Fl.Wl=ZR.bind(null,e.eventManager),e}function Fm(r){let e=te(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=aP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=oP.bind(null,e),e}var Or=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=wh(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return kI(this.persistence,new th,e.initialUser,this.serializer)}Hl(e){return new au(Zl.Jo,this.serializer)}zl(e){return new ah}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Or.provider={build:()=>new Or};var lh=class extends Or{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){j(this.persistence.referenceDelegate instanceof eh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new bl(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?vt.withCacheSize(this.cacheSizeBytes):vt.DEFAULT;return new au(n=>eh.Jo(n,t),this.serializer)}},hu=class extends Or{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await Fm(this.Xl.syncEngine),await da(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return kI(this.persistence,new th,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new bl(n,e.asyncQueue,t)}Zl(e,t){let n=new Vg(t,this.persistence);return new Lg(e.asyncQueue,n)}Hl(e){let t=Dm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?vt.withCacheSize(this.cacheSizeBytes):vt.DEFAULT;return new Ag(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,WI(),el(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new ah}},hh=class extends hu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof Ro&&(this.sharedClientState.syncEngine={$c:fP.bind(null,t),Uc:gP.bind(null,t),kc:mP.bind(null,t),La:pP.bind(null,t),Lc:BP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await dP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=WI();if(!Ro.En(t))throw new q(L.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=Dm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Ro(t,e.asyncQueue,n,e.clientId,e.initialUser)}},xr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Lw(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=cP.bind(null,this.syncEngine),await kg(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Ug})()}createDatastore(e){let t=wh(e.databaseInfo.databaseId),n=LS(e.databaseInfo);return VS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new Og(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Lw(this.syncEngine,t,0),(function(){return yl.En()?new yl:new Cd})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let f=new Jg(s,i,a,o,c,l);return h&&(f.ql=!0),f})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=te(t);G(vn,"RemoteStore shutting down."),n.vu.add(5),await _u(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};xr.provider={build:()=>new xr};/**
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
 */var kr="FirestoreClient",Wg=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Ze.UNAUTHENTICATED,this.clientId=Pi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{G(kr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(G(kr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Mt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=vm(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Uf(r,e){r.asyncQueue.verifyOperationInProgress(),G(kr,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await FI(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function Mw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await CP(r);G(kr,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Ow(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>Ow(e.remoteStore,s)),r._onlineComponents=e}async function CP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){G(kr,"Using user provided OfflineComponentProvider");try{await Uf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===L.FAILED_PRECONDITION||s.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Wt("Error using user provided cache. Falling back to memory cache: "+t),await Uf(r,new Or)}}else G(kr,"Using default OfflineComponentProvider"),await Uf(r,new lh(void 0));return r._offlineComponents}async function ZI(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(G(kr,"Using user provided OnlineComponentProvider"),await Mw(r,r._uninitializedComponentsProvider._online)):(G(kr,"Using default OnlineComponentProvider"),await Mw(r,new xr))),r._onlineComponents}function EP(r){return ZI(r).then(e=>e.syncEngine)}async function Bh(r){let e=await ZI(r),t=e.eventManager;return t.onListen=eP.bind(null,e.syncEngine),t.onUnlisten=nP.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=tP.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=rP.bind(null,e.syncEngine),t}function eT(r,e,t,n){let s=new ou(n),i=new lu(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>Sm(await Bh(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>Rm(await Bh(r),i))}}function tT(r,e,t={}){let n=new Mt;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new ou({next:p=>{h.Lu(),a.enqueueAndForget(()=>Rm(i,f));let C=p.docs.has(o);!C&&p.fromCache?l.reject(new q(L.UNAVAILABLE,"Failed to get document because the client is offline.")):C&&p.fromCache&&c&&c.source==="server"?l.reject(new q(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(p)},error:p=>l.reject(p)}),f=new lu(Ba(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Sm(i,f)})(await Bh(r),r.asyncQueue,e,t,n)),n.promise}function nT(r,e,t={}){let n=new Mt;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new ou({next:p=>{h.Lu(),a.enqueueAndForget(()=>Rm(i,f)),p.fromCache&&c.source==="server"?l.reject(new q(L.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(p)},error:p=>l.reject(p)}),f=new lu(o instanceof Ud?sR(o):o,h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Sm(i,f)})(await Bh(r),r.asyncQueue,e,t,n)),n.promise}function rT(r,e){let t=new Mt;return r.asyncQueue.enqueueAndForget(async()=>sP(await EP(r),e,t)),t.promise}/**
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
 */var Lm=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new _P(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Ar("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},_P=class extends Lm{data(){return super.data()}};/**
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
 */var fh=class{convertValue(e,t="none"){switch(Ue(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Er(e))return this.convertToInt32Value(e.mapValue);if($t(e))return this.convertToDecimal128Value(e.mapValue)}return Ae(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(an(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Gs.instance();case 1:return Us.instance();default:throw X(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Fr(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[Ns].arrayValue?.values?.map(n=>Ae(n.doubleValue));return new Gt(t)}convertToBsonObjectId(e){let t=e.fields?.[Os]?.stringValue??"";return new Ji(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Li],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=an(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new In(we.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[Un],n=Number(t?.mapValue?.fields?.[No]?.integerValue),s=Number(t?.mapValue?.fields?.[Oo]?.integerValue);return new zi(n,s)}convertToRegexValue(e){let t=e.fields?.[En]?.mapValue?.fields?.[ki]?.stringValue??"",n=e.fields?.[En]?.mapValue?.fields?.[Fi]?.stringValue??"";return new Xi(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[Lr]?.integerValue);return new $i(t)}convertToDecimal128Value(e){let t=e.fields?.[zn]?.stringValue??"";return new Wi(t)}convertGeoPoint(e){return new Hn(Ae(e.latitude),Ae(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=du(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Oi(e));default:return null}}convertTimestamp(e){let t=Jn(e);return new Te(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=pe.fromString(e);j(qD(n),9688,{name:e});let s=new Cr(n.get(1),n.get(3)),i=new $(n.popFirst(5));return s.isEqual(t)||Fe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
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
 */function Vm(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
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
 */var Gw="AsyncQueue",dh=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Dl(this,"async_queue_retry"),this.TE=()=>{let n=el();n&&G(Gw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=el();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=el();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new Mt;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Mr(e))throw e;G(Gw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Fe("INTERNAL UNHANDLED ERROR: ",Uw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Fg.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&X(47125,{dE:Uw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Uw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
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
 */var Sn=class extends cm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new dh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new dh(e),this._firestoreClient=void 0,await e}}};function Mm(r,e,t){t||(t=sl);let n=ii(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(tn(i,e))return s;throw new q(L.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(L.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<$D)throw new q(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&zr(e.host)&&qu(e.host),n.initialize({options:e,instanceIdentifier:t})}function ma(r){if(r._terminated)throw new q(L.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||yP(r),r._firestoreClient}function yP(r){let e=r._freezeSettings(),t=GS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Wg(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function Gm(r){if(r._initialized&&!r._terminated)throw new q(L.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new Mt;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!Tr.En())return Promise.resolve();let s=n+xI;await Tr.delete(s)})(Dm(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function Um(r){return xE(r.app,"firestore",r._databaseId.database),r._delete()}/**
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
 */var la=class extends fh{constructor(e){super(),this.firestore=e}convertBytes(e){return new In(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new je(this.firestore,null,t)}};/**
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
 */var dr=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},gr=class r extends Lm{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Ss(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Ar("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new q(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};gr._jsonSchemaVersion="firestore/documentSnapshot/1.0",gr._jsonSchema={type:Le("string",gr._jsonSchemaVersion),bundleSource:Le("string","DocumentSnapshot"),bundleName:Le("string"),bundle:Le("string")};var Ss=class extends gr{data(e={}){return super.data(e)}},mr=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new dr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Ss(this._firestore,this._userDataWriter,n.key,n,new dr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{Ne(s._snapshot.query)?fg(s._snapshot.query):sm(s.query._query);let c=new Ss(s._firestore,s._userDataWriter,o.doc.key,o.doc,new dr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new Ss(s._firestore,s._userDataWriter,o.doc.key,o.doc,new dr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:wP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new q(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Pi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function wP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X(61501,{type:r})}}/**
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
 */mr._jsonSchemaVersion="firestore/querySnapshot/1.0",mr._jsonSchema={type:Le("string",mr._jsonSchemaVersion),bundleSource:Le("string","QuerySnapshot"),bundleName:Le("string"),bundle:Le("string")};/**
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
 */function oT(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new q(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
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
 */function sT(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var qm=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=DP(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function uT(r){return new qm(r)}var jm=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xr.provider,this._offlineComponentProvider={build:t=>new hu(t,e?.cacheSizeBytes,this.forceOwnership)}}},Km=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xr.provider,this._offlineComponentProvider={build:t=>new hh(t,e?.cacheSizeBytes)}}};function DP(r){return new jm(r?.forceOwnership)}function cT(){return new Km}/**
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
 */var Jm=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=lm(e)}set(e,t,n){this._verifyNotCommitted();let s=Hm(e,this._firestore),i=Vm(s.converter,t,n),a=hm(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,_t.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Hm(e,this._firestore),a;return a=typeof(t=Pe(t))=="string"||t instanceof pt?eI(this._dataReader,"WriteBatch.update",i._key,t,n,s):ZD(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,_t.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Hm(e,this._firestore);return this._mutations=this._mutations.concat(new Ls(t._key,_t.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new q(L.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Hm(r,e){if((r=Pe(r)).firestore!==e)throw new q(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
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
 */function zm(r){r=cn(r,je);let e=cn(r.firestore,Sn),t=ma(e);return tT(t,r._key).then(n=>BT(e,r,n))}function lT(r){r=cn(r,Yi);let e=cn(r.firestore,Sn),t=ma(e),n=new la(e);return oT(r._query),nT(t,r._query).then(s=>new mr(e,n,r,s))}function Wm(r,e,t){r=cn(r,je);let n=cn(r.firestore,Sn),s=Vm(r.converter,e,t),i=lm(n);return hT(n,[hm(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,_t.none())])}function Oh(r,...e){r=Pe(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||sT(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(sT(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof je)a=cn(r.firestore,Sn),o=Ba(r._key.path),i={next:l=>{e[n]&&e[n](BT(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=cn(r,Yi);a=cn(l.firestore,Sn),o=l._query;let h=new la(a);i={next:f=>{e[n]&&e[n](new mr(a,h,l,f))},error:e[n+1],complete:e[n+2]},oT(r._query)}let c=ma(a);return eT(c,o,s,i)}function hT(r,e){let t=ma(r);return rT(t,e)}function BT(r,e,t){let n=t.docs.get(e._key),s=new la(r);return new gr(r,s,e._key,n,new dr(t.hasPendingWrites,t.fromCache),e.converter)}function fT(r){return r=cn(r,Sn),ma(r),new Jm(r,e=>hT(r,e))}/**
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
 */var iT="@firebase/firestore",aT="4.21.0";(function(e,t=!0){Hw(or),ar(new Ht("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new Sn(new Cl(n.getProvider("auth-internal")),new _l(a,n.getProvider("app-check-internal")),Zw(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),nn(iT,aT,e),nn(iT,aT,"esm2020")})();var IP={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},ET=PB(IP),Xm=ff(ET),Dt=Mm(ET,{localCache:uT({tabManager:cT()})}),Rt=self.APP,Be=r=>document.getElementById(r),yu=document.documentElement,Ca=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ut={get(r){try{return JSON.parse(localStorage.getItem("rekodAwan_"+r))}catch{return null}},set(r,e){try{localStorage.setItem("rekodAwan_"+r,JSON.stringify(e))}catch{}}},Xt=r=>Array.isArray(r)?"["+r.map(Xt)+"]":r&&typeof r=="object"?"{"+Object.keys(r).sort().filter(e=>r[e]!==void 0).map(e=>JSON.stringify(e)+":"+Xt(r[e]))+"}":JSON.stringify(r??null),Qm=r=>JSON.parse(JSON.stringify(r)),Pn="*",Se="",wu="",Zt=!1,Oe="",en=[],xh=null,rt=new Map;function Ea(r,{login:e=!1,out:t=!1,again:n=!1}={}){yu.removeAttribute("data-masuk"),Be("gTxt").textContent=r,Be("gIn").hidden=!e,Be("gOut").hidden=!t,Be("gAgain").hidden=!n}var TP={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};Be("gIn").onclick=async()=>{Be("gErr").textContent="";try{{let r=new ts;r.setCustomParameters({prompt:"select_account"}),await Bf(Xm,r)}}catch(r){Be("gErr").textContent=TP[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};Be("gAgain").onclick=()=>location.reload();async function AP(){if(([...rt.values()].some(r=>r.pend)||nC)&&!Be("outBtn").dataset.sure){Be("outBtn").dataset.sure=1,Be("outMsg").textContent="Ada rekod yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan sekali lagi untuk keluar dan membuang rekod itu.";return}for(let r of[...rt.keys()])Zm(r);xh?.(),kh?.();for(let r of["saya","ruang","siap","pindah"])try{localStorage.removeItem("rekodAwan_"+r)}catch{}await cf(Xm);try{await Um(Dt),await Gm(Dt)}catch{}location.reload()}Be("gOut").onclick=Be("outBtn").onclick=AP;async function _T(){try{return await zm(Rn(Dt,"sistem","utama")).then(r=>{if(r.metadata.fromCache)throw{code:"unavailable"}}),"utama"}catch(r){if(r.code!=="permission-denied")throw r}try{let r=await zm(Rn(Dt,"guru",Se));if(r.metadata.fromCache)throw{code:"unavailable"};return r.exists()&&r.data().aktif===!0?(wu=r.data().nama||"","guru"):"tiada"}catch(r){if(r.code==="permission-denied")return"peraturan";throw r}}function yT(r){for(let e of[...rt.keys()])Zm(e);xh?.(),kh?.(),xh=kh=null,Ut.set("saya",null),Ea(r==="peraturan"?"Pangkalan data belum dibuka. Pentadbir perlu menampal peraturan akses di Firebase (Firestore \u203A Rules).":`${Se} belum dibenarkan. Beri e-mel ini kepada pentadbir pusat untuk ditambah, kemudian tekan "Cuba lagi".`,{out:!0,again:!0})}uf(Xm,async r=>{if(!r){Ea("Log masuk dengan akaun Google yang didaftarkan oleh pusat.",{login:!0});return}Se=(r.email||"").toLowerCase();let e=Ut.get("saya"),t=e&&e.me===Se;t?(wu=e.nama,CT(e.p)):Ea("Menyemak akses\u2026",{out:!0});try{let n=await _T();if(n!=="utama"&&n!=="guru"){yT(n);return}Ut.set("saya",{me:Se,p:n,nama:wu}),t?n==="utama"!==Zt&&location.reload():CT(n)}catch{t||Ea('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});function Zm(r){rt.get(r)?.un.forEach(e=>e()),rt.delete(r)}function wT(r){if(rt.has(r))return;let e={tet:new Map,murid:new Map,pend:!1,un:[]},t={};rt.set(r,e);let n=(Ut.get("siap")||[]).includes(r);for(let s of["tet","murid"])e.un.push(Oh(fa(Dt,"data",r,s),{includeMetadataChanges:!0},i=>{if(e[s]=new Map(i.docs.map(a=>[a.id,a.data()])),t[s]={ok:n||!i.metadata.fromCache,pend:i.metadata.hasPendingWrites},e.pend=!!(t.tet?.pend||t.murid?.pend),t.tet?.ok&&t.murid?.ok&&!e.siap&&(e.siap=!0),t.tet&&t.murid&&!i.metadata.fromCache){let a=Ut.get("siap")||[];a.includes(r)||Ut.set("siap",[...a,r])}eC()},i=>{i.code==="permission-denied"?_T().then(a=>{a!=="utama"&&a!=="guru"&&yT(a)}).catch(()=>{}):Be("status").textContent="Ralat sambungan. Buka semula app."}))}var dT=0,eC=()=>{clearTimeout(dT),dT=setTimeout(PP,60)};function bP(r){let e=rt.get(r),t={...e.tet.get("utama")||{},p:{}},n=i=>t.p[i]??={k12:1,k2:1,students:[],logs:[]};for(let[i,a]of e.tet)i.startsWith("p_")&&Object.assign(n(i.slice(2)),a);let s=[...e.murid.values()].filter(i=>i.s&&i.p).sort((i,a)=>(i.o||0)-(a.o||0));for(let i of s){let a=n(i.p);a.students.push(i.s),a.logs.push(...Object.values(i.r||{})),i.h&&((a.hd??={})[i.s.id]=i.h)}for(let i in t.p)t.p[i].logs.sort((a,o)=>(a.o||0)-(o.o||0));return t}var _a=new Map,tC=!1,nC=!1,kh=null,Lh=r=>{let e=Rt.clean(bP(r));if(Zt){let t=_a.get(r)||{};for(let n of Object.values(e.p))for(let s of n.students){let i=t[s.id];i&&(s.parent=i.parent||s.parent,s.phone=i.phone||s.phone)}}return e},$m=r=>Zt?{...r,parent:"",phone:""}:r,DT=r=>Rn(Dt,"data",Se,"penjaga",r);function vP(){let r=(Ut.get("siap")||[]).includes("penjaga");kh=Oh(fa(Dt,"data",Se,"penjaga"),{includeMetadataChanges:!0},e=>{if(_a=new Map(e.docs.map(t=>[t.id,t.data().m||{}])),nC=e.metadata.hasPendingWrites,(r||!e.metadata.fromCache)&&(tC=!0),!e.metadata.fromCache){let t=Ut.get("siap")||[];t.includes("penjaga")||Ut.set("siap",[...t,"penjaga"]),TT()}eC()},()=>{})}function IT(r,e){let t=_a.get(r)||{},n={},s=[];for(let[i,a]of e){let o=a.s;if(!a.p||!o?.id||!(o.parent||o.phone))continue;let c=n[o.id]||t[o.id]||{};n[o.id]={parent:c.parent||o.parent||"",phone:c.phone||o.phone||""},s.push(l=>l.set(Rn(Dt,"data",r,"murid",i),{s:{parent:"",phone:""}},{mergeFields:[new pt("s","parent"),new pt("s","phone")]})),e.set(i,{...a,s:{...o,parent:"",phone:""}})}s.length&&(_a.set(r,{...t,...n}),s.unshift(i=>i.set(DT(r),{m:n},{mergeFields:Object.keys(n).map(a=>new pt("m",a))})),AT(s))}var Ym=!1;async function TT(){if(!(Ym||!tC||!en.length)){Ym=!0;try{for(let r of en){let e=Ut.get("pindah")||[];if(e.includes(r.emel))continue;let t=await lT(fa(Dt,"data",r.emel,"murid"));if(t.metadata.fromCache)break;IT(r.emel,new Map(t.docs.map(n=>[n.id,n.data()]))),Ut.set("pindah",[...e,r.emel])}}catch{}Ym=!1}}function AT(r){for(let e=0;e<r.length;e+=200){let t=fT(Dt);r.slice(e,e+200).forEach(n=>n(t)),t.commit().catch(n=>{Be("status").textContent=n.code==="permission-denied"?"Rekod ditolak: akses akaun ini telah berubah.":"Rekod tidak dapat dihantar ("+n.code+")."})}}function Fh(r){let e=new Map;e.set("tet/utama",{teacher:r.teacher||"",school:r.school||"",cp:r.cp||[],since:r.since||null});for(let t in r.p||{}){let{students:n=[],logs:s=[],hd:i={},...a}=r.p[t];e.set("tet/p_"+t,{classes:a.classes||[],mats:a.mats||[],jad:a.jad||[],k12:a.k12?1:0,k2:a.k2?1:0});let o={};for(let c of s)(o[c.sid]??={})[c.id]=c;for(let c of n)e.set("murid/"+encodeURIComponent(t+"__"+c.id),{p:t,s:c,r:o[c.id]||{},h:i[c.id]||{}})}return e}function SP(){let r={cp:[],p:{}},e=[],t=new Map,n=i=>i.lv?.length===1&&i.lv[0]==="Kehadiran sahaja";[...rt.keys()].forEach((i,a)=>{let o=Lh(i),c=rC(i),l=f=>f?f+" \xB7 "+c:"",h={};for(let f of o.cp){let p=f.name.toLowerCase();if(n(f)&&t.has(p)){h[f.id]=t.get(p);continue}n(f)&&t.set(p,f.id),r.cp.push(f),e.push(c)}for(let f in o.p){let p=o.p[f],C=r.p[h[f]||f]??={k12:1,k2:1,classes:[],mats:[],jad:[],students:[],logs:[]};C.classes.push(...(p.classes||[]).map(l)),C.jad.push(...(p.jad||[]).map(g=>({...g,c:l(g.c)})));for(let g of p.mats||[])C.mats.includes(g)||C.mats.push(g);for(let g of p.students)C.students.push({...g,id:a+"~"+g.id,cls:l(g.cls)});for(let g of p.logs)C.logs.push({...g,id:a+"~"+g.id,sid:a+"~"+g.sid});for(let g in p.hd||{})(C.hd??={})[a+"~"+g]=p.hd[g]}});let s=r.cp.map(i=>i.name.toLowerCase());return r.cp=r.cp.map((i,a)=>s.indexOf(s[a])===s.lastIndexOf(s[a])?i:{...i,name:i.name+" \xB7 "+e[a]}),Rt.clean(r)}var rC=r=>r===Se&&Zt?"Saya":en.find(e=>e.emel===r)?.nama||r;function RP(){return[...rt.keys()].map(r=>{let e=Lh(r),t=Rt.progs(e),n=Object.entries(e.p).filter(([,s])=>s.students.length);return{emel:r,saya:r===Se,nama:rC(r),aktif:r===Se||!!en.find(s=>s.emel===r)?.aktif,n:new Set(n.flatMap(([,s])=>s.students.map(i=>i.id))).size,kelas:Object.values(e.p).reduce((s,i)=>s+(i.classes||[]).length,0),prog:n.map(([s,i])=>[t[s].name,i.students.length])}})}var ya="";function PP(){let r=[...rt.values()];if(!r.length||!r.every(n=>n.siap)||Zt&&!tC){yu.hasAttribute("data-masuk")?Be("status").textContent="Memuatkan\u2026":Ea("Memuatkan rekod\u2026",{out:!0});return}if(Zt)for(let[n,s]of rt)IT(n,s.murid);let e=Oe===Pn?SP():Lh(Oe);Rt.ringkas=Oe===Pn?RP():null,Oe!==Pn&&(e.teacher||=Oe===Se?wu:rC(Oe));let t=ya!==Oe;(t||Xt([...Fh(e)])!==Xt([...Fh(Rt.R)]))&&Rt.set(e,t),t&&(ya=Oe,yu.toggleAttribute("data-lihat",Oe===Pn)),yu.setAttribute("data-masuk",""),Rt.tab(),Du(),NP()}function Du(){let r=[...rt.values()].some(e=>e.pend)||nC;Be("status").textContent=Oe===Pn?"Paparan semua guru. Pilih seorang guru untuk mencatat atau mengubah.":r?navigator.onLine?"Menghantar\u2026":"Tiada internet. Rekod akan dihantar apabila bersambung.":navigator.onLine?"Disimpan dalam talian":"Tiada internet. Cikgu masih boleh mencatat."}addEventListener("online",()=>ya&&Du());addEventListener("offline",()=>ya&&Du());var pT=0,gT=()=>pT=Math.max(pT+1,Date.now());function bT(){if(Oe===Pn||ya!==Oe)return;let r=Oe,e=rt.get(r);if(!e?.siap)return;let t=Fh(Lh(r)),n=Fh(Rt.R),s=[];for(let[i,a]of n){let o=t.get(i),[c,l]=i.split("/"),h=Rn(Dt,"data",r,c,l);if(c==="tet"){if(!o||!e.tet.has(l)||Xt(o)!==Xt(a)){let J=Qm(a);s.push(ce=>ce.set(h,J)),e.tet.set(l,J)}continue}let f=e.murid.get(l),p={},C=[],g={},S={},O=o?.h||{},U={...f?.h};for(let J in a.h)O[J]!==a.h[J]&&(S[J]=U[J]=a.h[J],C.push(new pt("h",J)));for(let J in O)a.h[J]||(S[J]=mu(),delete U[J],C.push(new pt("h",J)));o||(p.p=a.p,p.o=gT(),C.push("p","o")),(!o||Xt($m(o.s))!==Xt($m(a.s)))&&(p.s=Qm($m(a.s)),C.push("s"));for(let J in a.r)(!o||!o.r[J]||Xt(o.r[J])!==Xt(a.r[J]))&&(g[J]={...Qm(a.r[J]),o:f?.r?.[J]?.o||gT()},C.push(new pt("r",J)));let z=o?Object.keys(o.r).filter(J=>!a.r[J]):[];if(!C.length&&!z.length)continue;let H={...f,...p,r:{...f?.r,...g},h:U};Object.keys(S).length&&(p.h=S);for(let J of z)delete H.r[J],g[J]=mu(),C.push(new pt("r",J));Object.keys(g).length&&(p.r=g),s.push(J=>J.set(h,p,{mergeFields:C})),e.murid.set(l,H)}for(let i of t.keys())if(!n.has(i)){let[a,o]=i.split("/");s.push(c=>c.delete(Rn(Dt,"data",r,a,o))),e[a].delete(o)}if(Zt){let i=_a.get(r)||{},a={...i},o={},c=new Set;for(let h of n.values())if(h.s){let f=h.s.id,p={parent:h.s.parent||"",phone:h.s.phone||""};c.add(f),(i[f]||p.parent||p.phone)&&Xt(i[f])!==Xt(p)&&(o[f]=a[f]=p)}for(let h of t.values())h.s&&!c.has(h.s.id)&&i[h.s.id]&&(o[h.s.id]=mu(),delete a[h.s.id]);let l=Object.keys(o).map(h=>new pt("m",h));l.length&&(_a.set(r,a),s.push(h=>h.set(DT(r),{m:o},{mergeFields:l})))}if(!s.length){Du();return}e.pend=!0,Du(),AT(s)}function vT(){try{if(localStorage.getItem("rekodBacaan_naik"))return null;let r=Rt.clean(JSON.parse(localStorage.getItem("rekodBacaan")));return!r.sample&&Rt.cnt(r)[0]?r:null}catch{return null}}function NP(){let r=Oe===Se&&vT();if(Be("naikBar").hidden=!r,r){let[e,t]=Rt.cnt(r);Be("naikTxt").textContent=`Peranti ini ada ${e} murid dan ${t} rekod lama yang belum ada dalam akaun.`}}var ST=()=>{try{localStorage.setItem("rekodBacaan_naik",Se)}catch{}Be("naikBar").hidden=!0};Be("naikNo").onclick=ST;Be("naikYa").onclick=()=>{let r=vT();if(!r||Oe!==Se)return;let e=Rt.R;for(let t of r.cp)e.cp.some(n=>n.id===t.id)||e.cp.push(t);for(let t in r.p){let n=r.p[t],s=e.p[t]??={k12:n.k12,k2:n.k2,students:[],logs:[]};s.students.length||(s.k12=n.k12,s.k2=n.k2);for(let o of["classes","mats"]){let c=n[o]||(o==="classes"?[...new Set(n.students.map(l=>l.cls).filter(Boolean))]:[]);s[o]=[...new Set([...s[o]||[],...c])]}s.jad=[...s.jad||[],...(n.jad||[]).filter(o=>!(s.jad||[]).some(c=>c.c===o.c))];let i=new Set(s.students.map(o=>o.id)),a=new Set(s.logs.map(o=>o.id));s.students.push(...n.students.filter(o=>!i.has(o.id))),s.logs.push(...n.logs.filter(o=>!a.has(o.id))),s.hd??={};for(let o in n.hd||{})s.hd[o]={...n.hd[o],...s.hd[o]}}r.teacher&&(!e.teacher||e.teacher===wu)&&(e.teacher=r.teacher),e.since??=r.since,Rt.set(e,!0),bT(),ST()};function RT(r){r!==Pn&&r!==Se&&!en.some(t=>t.emel===r)&&(r=Se),Oe=r,ya="",Ut.set("ruang",r);let e=r===Pn?[Se,...en.map(t=>t.emel)]:[r];for(let t of[...rt.keys()])e.includes(t)||Zm(t);if(r===Pn){let t=new Map(rt);rt.clear();for(let n of e)t.has(n)&&rt.set(n,t.get(n))}e.forEach(wT),Be("ruang").value=r,eC()}function mT(){Be("ruang").innerHTML=`<option value="${Ca(Se)}">Kelas saya</option>`+(en.length?'<option value="*">Semua guru</option>':"")+en.map(r=>`<option value="${Ca(r.emel)}">${Ca(r.nama||r.emel)}${r.aktif?"":" (dihentikan)"}</option>`).join(""),Be("ruang").value=Oe,Be("gList").innerHTML=en.map(r=>`<div class="grow"><div><b>${Ca(r.nama)}</b><div class="small">${Ca(r.emel)} \xB7 ${r.aktif?"aktif":"akses dihentikan"}</div></div><button class="btn alt" type="button" data-guru="${Ca(r.emel)}">${r.aktif?"Hentikan akses":"Beri semula akses"}</button></div>`).join("")||'<p class="small">Belum ada guru. Tambah guru pertama di bawah.</p>'}Be("ruang").onchange=()=>RT(Be("ruang").value);Be("gForm").onsubmit=async r=>{r.preventDefault();let e=Be("gEmel").value.trim().toLowerCase(),t=Be("gNama").value.trim().slice(0,60),n=Be("gMsg");if(!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(e)){n.textContent="E-mel tidak lengkap.";return}if(e===Se){n.textContent="Ini akaun utama. Ia sudah ada akses.";return}if(en.some(s=>s.emel===e)){n.textContent="E-mel ini sudah ada dalam senarai.";return}Wm(Rn(Dt,"guru",e),{nama:t,aktif:!0}).catch(()=>{n.textContent="Tidak dapat menambah guru. Cuba lagi."}),Be("gForm").reset(),n.textContent=`${t} ditambah. Hantar pautan app, dan minta log masuk dengan ${e}.`};Be("gList").onclick=r=>{let e=r.target.closest("[data-guru]");if(!e)return;let t=en.find(n=>n.emel===e.dataset.guru);if(t.aktif&&!e.dataset.sure){e.dataset.sure=1,e.textContent="Pasti hentikan?";return}Wm(Rn(Dt,"guru",t.emel),{nama:t.nama||"",aktif:!t.aktif}).catch(()=>{Be("gMsg").textContent="Tidak dapat mengubah akses. Cuba lagi."}),Be("gMsg").textContent=t.aktif?`Akses ${t.nama} dihentikan. Rekodnya masih boleh dilihat di sini.`:`${t.nama} boleh log masuk semula.`};function CT(r){if(Zt=r==="utama",yu.toggleAttribute("data-guru",!Zt),Be("akaun").textContent=Se+(Zt?" (akaun utama)":""),Be("ruangBox").hidden=Be("guruCard").hidden=!Zt,Rt.simpan=bT,Ea("Memuatkan rekod\u2026",{out:!0}),!Zt){Oe=Se,wT(Se);return}vP();let e=0;xh=Oh(fa(Dt,"guru"),t=>{en=t.docs.map(n=>({emel:n.id,...n.data()})).sort((n,s)=>(n.nama||"").localeCompare(s.nama||"")),!e++||Oe===Pn?(Oe||(Oe=Ut.get("ruang")||Se),mT(),RT(Oe)):mT(),TT()},()=>{})}})();
