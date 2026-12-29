export interface AddressRequest {
  address: string; // 도로명 주소
  addressDetail: string; // 상세 주소
  addressJibun: string; // 지번 주소
  regionCity: string; // 시/군/구
  zonecode: string; // 우편번호
  sigunguCode?: string; // 시군구 코드 (지역별 정책 조회용)
}
