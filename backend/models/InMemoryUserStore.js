// Simple in-memory user store for testing without MongoDB
class InMemoryUserStore {
  constructor() {
    this.users = new Map();
    this.usersByEmail = new Map();
    this.nextId = 1;
  }

  async create(userData) {
    const id = this.nextId++;
    const user = {
      _id: id,
      ...userData,
      createdAt: new Date(),
      favorites: []
    };
    
    this.users.set(id, user);
    this.usersByEmail.set(user.email, user);
    
    return user;
  }

  async findById(id) {
    return this.users.get(parseInt(id)) || null;
  }

  async findOne(query) {
    if (query.email) {
      return this.usersByEmail.get(query.email) || null;
    }
    
    if (query.$or) {
      const emailQuery = query.$or.find(q => q.email);
      const usernameQuery = query.$or.find(q => q.username);
      
      if (emailQuery) {
        const user = this.usersByEmail.get(emailQuery.email);
        if (user) return user;
      }
      
      if (usernameQuery) {
        for (const user of this.users.values()) {
          if (user.username === usernameQuery.username) {
            return user;
          }
        }
      }
    }
    
    return null;
  }

  async save(user) {
    this.users.set(user._id, user);
    this.usersByEmail.set(user.email, user);
    return user;
  }
}

module.exports = new InMemoryUserStore();
