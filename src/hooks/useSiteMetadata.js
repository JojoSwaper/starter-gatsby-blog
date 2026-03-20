import { graphql, useStaticQuery } from 'gatsby'

export function useSiteMetadata() {
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          siteUrl
        }
      }
    }
  `)
  return data.site.siteMetadata
}
